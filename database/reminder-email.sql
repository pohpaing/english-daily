-- คำสั่งสำหรับอีเมลเตือน (รันหลัง reminders.sql แก้แล้วรันซ้ำได้)
-- ไฟล์นี้ไม่มีความลับ เปิดสาธารณะได้

-- 1. ใครควรได้รับอีเมลตอนนี้ ใช้ได้เฉพาะโปรแกรมส่งอีเมล
--    ปกติ: เปิดการเตือน วันนี้ยังไม่ได้เรียน ยังไม่เคยส่งวันนี้ และเรียนครั้งล่าสุดไม่เกิน 7 วัน
--    ใส่ test_email: เลือกเฉพาะอีเมลนั้น ไม่ดูเงื่อนไขอื่น แต่ต้องเปิดการเตือนไว้
create or replace function public.reminders_due(test_email text default null)
returns table (user_id uuid, email text, stop_code uuid, streak integer, waiting integer)
language sql
stable
security definer
set search_path = ''
as $$
  with clock as (
    select (now() at time zone 'Asia/Bangkok')::date as today
  ),
  people as (
    select r.user_id, u.email::text as email, r.stop_code, r.last_sent
    from public.reminders r
    join auth.users u on u.id = r.user_id
    where u.email is not null
      and (test_email is null or lower(u.email) = lower(trim(test_email)))
  ),
  studied as ( -- วันที่เรียนของแต่ละคน นับตามเวลาไทย
    select distinct a.user_id, (a.answered_at at time zone 'Asia/Bangkok')::date as day
    from public.answers a
    join people p on p.user_id = a.user_id
  ),
  latest as (
    select s.user_id, max(s.day) as day from studied s group by s.user_id
  ),
  streaks as ( -- เรียนติดกันกี่วัน นับถอยจากวันล่าสุด ถ้าขาดเมื่อวานไปแล้วคือ 0
    select n.user_id, count(*)::integer as days
    from (
      select s.user_id, s.day, l.day as last_day,
        row_number() over (partition by s.user_id order by s.day desc) - 1 as place
      from studied s
      join latest l on l.user_id = s.user_id
    ) n, clock c
    where n.day = n.last_day - n.place::integer and n.last_day >= c.today - 1
    group by n.user_id
  ),
  missed as ( -- กฎที่เคยพลาด และพลาดครั้งล่าสุดเมื่อไร
    select a.user_id, a.rule, max(a.answered_at) as last_wrong
    from public.answers a
    join people p on p.user_id = a.user_id
    where not a.correct
    group by a.user_id, a.rule
  ),
  waits as ( -- ยังตอบถูกไม่ครบ 2 วันหลังพลาดครั้งล่าสุด (แบบเดียวกับ summarizeRules ใน history.js)
    select m.user_id, count(*)::integer as rules
    from missed m
    where (
      select count(distinct (a.answered_at at time zone 'Asia/Bangkok')::date)
      from public.answers a
      where a.user_id = m.user_id and a.rule = m.rule and a.correct and a.answered_at > m.last_wrong
    ) < 2
    group by m.user_id
  )
  select p.user_id, p.email, p.stop_code, coalesce(s.days, 0), coalesce(w.rules, 0)
  from people p
  cross join clock c
  left join latest l on l.user_id = p.user_id
  left join streaks s on s.user_id = p.user_id
  left join waits w on w.user_id = p.user_id
  where test_email is not null
    or (l.day between c.today - 7 and c.today - 1
      and (p.last_sent is null or p.last_sent < c.today));
$$;

revoke execute on function public.reminders_due(text) from public, anon, authenticated;
grant execute on function public.reminders_due(text) to service_role;

-- 2. จดว่าวันนี้ส่งให้คนนี้แล้ว คืนค่า true เฉพาะครั้งแรกของวัน กันส่งซ้ำ
create or replace function public.reminder_claim(person uuid)
returns boolean
language sql
security definer
set search_path = ''
as $$
  with done as (
    update public.reminders
    set last_sent = (now() at time zone 'Asia/Bangkok')::date
    where user_id = person
      and (last_sent is null or last_sent < (now() at time zone 'Asia/Bangkok')::date)
    returning 1
  )
  select exists (select 1 from done);
$$;

revoke execute on function public.reminder_claim(uuid) from public, anon, authenticated;
grant execute on function public.reminder_claim(uuid) to service_role;

-- 3. ปิดการเตือนจากลิงก์ท้ายอีเมล ไม่ต้องล็อกอิน แต่ต้องมีรหัสในลิงก์
create or replace function public.stop_reminder(code uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  delete from public.reminders where stop_code = code;
$$;

revoke execute on function public.stop_reminder(uuid) from public;
grant execute on function public.stop_reminder(uuid) to anon, authenticated;
