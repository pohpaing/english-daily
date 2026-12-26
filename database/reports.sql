-- ปุ่ม "แจ้งข้อนี้" และคำสั่งตรวจสุขภาพเว็บ (รันหลัง reminder-schedule.sql แก้แล้วรันซ้ำได้)
-- ไฟล์นี้ไม่มีความลับ เปิดสาธารณะได้
--
-- รันแล้ว ดูสุขภาพเว็บได้ทุกเมื่อด้วยบรรทัดนี้:
--   select * from site_health();
-- แก้โจทย์ที่ถูกแจ้งแล้ว ลบออกจากรายการด้วยบรรทัดนี้ (เปลี่ยนรหัสข้อ):
--   delete from reports where question_id = '5-03';

-- 1. เก็บเป็นยอดนับ ไม่เก็บว่าใครแจ้ง
create table if not exists public.reports (
  question_id text not null,
  reason text not null,
  day date not null,
  total integer not null default 1,
  primary key (question_id, reason, day)
);

-- 2. ไม่มีใครอ่านหรือแก้ตารางนี้จากหน้าเว็บได้ แจ้งได้ทางคำสั่งข้อ 3 เท่านั้น
alter table public.reports enable row level security;
revoke all on public.reports from anon, authenticated;

-- 3. รับการแจ้งจากหน้าเว็บ ไม่ต้องล็อกอิน รับเฉพาะรหัสข้อและเหตุผลที่รู้จัก
create or replace function public.report_question(question text, why text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if question is null or question !~ '^(d-[0-9]{3}|[0-9]{1,2}-t?[0-9]{2}r?)$' then
    raise exception 'ไม่รู้จักข้อนี้';
  end if;
  if why is null or why not in ('question', 'answer', 'wrong', 'sound') then
    raise exception 'ไม่รู้จักเหตุผลนี้';
  end if;
  insert into public.reports as r (question_id, reason, day)
  values (question, why, (now() at time zone 'Asia/Bangkok')::date)
  on conflict (question_id, reason, day)
  do update set total = least(r.total + 1, 1000); -- กันคนกดรัวจนตัวเลขใหญ่เกินจริง
end;
$$;

revoke execute on function public.report_question(text, text) from public;
grant execute on function public.report_question(text, text) to anon, authenticated;

-- 4. ตรวจสุขภาพเว็บ ใช้ได้เฉพาะเจ้าของใน SQL Editor
create or replace function public.site_health()
returns table ("เรื่อง" text, "ผล" text)
language sql
stable
set search_path = ''
as $$
  with recent as (
    select user_id from public.answers where answered_at > now() - interval '7 days'
  ),
  timer as (
    select d.status, d.start_time
    from cron.job_run_details d
    join cron.job j on j.jobid = d.jobid
    where j.jobname = 'remind-daily'
    order by d.start_time desc limit 1
  ),
  reply as (
    select status_code, content, error_msg, created
    from net._http_response order by created desc limit 1
  ),
  found as (
    select question_id, reason, sum(total) as times, max(day) as last_day
    from public.reports
    where day > (now() at time zone 'Asia/Bangkok')::date - 30
    group by question_id, reason
    order by times desc, last_day desc, question_id limit 30
  ),
  lines as (
    select 1 as place, 0::bigint as times, 'บัญชีทั้งหมด' as item, (select count(*) from auth.users) || ' คน' as result
    union all
    select 2, 0, 'เรียนใน 7 วันล่าสุด', (select count(distinct user_id) || ' คน ตอบ ' || count(*) || ' ครั้ง' from recent)
    union all
    select 3, 0, 'เปิดอีเมลเตือน', (select count(*) from public.reminders) || ' คน'
    union all
    select 4, 0, 'ส่งเตือนล่าสุด', coalesce(
      (select to_char(last_sent, 'DD/MM/YYYY') || ' ส่ง ' || count(*) || ' คน'
       from public.reminders where last_sent is not null group by last_sent order by last_sent desc limit 1),
      'ยังไม่เคยส่ง')
    union all
    select 5, 0, 'ตัวตั้งเวลา 1 ทุ่ม', coalesce(
      (select case when status = 'succeeded' and start_time > now() - interval '25 hours' then '✓ ปกติ' else '✗ มีปัญหา ' || status end
         || ' รอบล่าสุด ' || to_char(start_time at time zone 'Asia/Bangkok', 'DD/MM/YYYY HH24:MI') from timer),
      '✗ ยังไม่เคยทำงาน')
    union all
    select 6, 0, 'โปรแกรมส่งอีเมล', coalesce(
      (select case when status_code = 200 and content like '%"errors":[]%' then '✓ ปกติ' else '✗ มีปัญหา ' end
         || ' ' || coalesce(left(content, 200), error_msg, 'ไม่มีคำตอบ') from reply),
      '– ดูผลได้เฉพาะช่วง 1 ทุ่มถึงตี 1')
    union all
    select 7, -times, 'แจ้งข้อ ' || question_id,
      case reason when 'question' then 'อ่านโจทย์ไม่เข้าใจ' when 'answer' then 'อ่านเฉลยไม่เข้าใจ'
        when 'wrong' then 'คิดว่าเฉลยผิด' else 'เสียงมีปัญหา' end
      || ' ' || times || ' ครั้ง ล่าสุด ' || to_char(last_day, 'DD/MM/YYYY')
    from found
    union all
    select 8, 0, 'ข้อที่ถูกแจ้ง', 'ยังไม่มีใน 30 วันนี้' where not exists (select 1 from found)
  )
  select item, result from lines order by place, times, item;
$$;

revoke execute on function public.site_health() from public, anon, authenticated;
