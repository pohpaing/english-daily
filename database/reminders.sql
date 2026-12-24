-- ที่เก็บว่าใครเปิดอีเมลเตือน (รันครั้งเดียวใน SQL Editor)
-- มีแถว = เปิดการเตือน ไม่มีแถว = ปิด ทุกคนจึงเริ่มจากปิด
-- ไฟล์นี้ไม่มีความลับ เปิดสาธารณะได้

-- 1. ตาราง: 1 คนมีได้ 1 แถว ลบบัญชีแล้วแถวนี้หายไปด้วย
create table public.reminders (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  stop_code uuid not null unique default gen_random_uuid(), -- รหัสในลิงก์ปิดการเตือนท้ายอีเมล
  last_sent date -- วันที่ส่งล่าสุด กันส่งซ้ำในวันเดียวกัน
);

-- 2. เปิดระบบป้องกันรายแถว (Row Level Security)
alter table public.reminders enable row level security;

-- 3. คนที่ล็อกอินเห็นและเพิ่มได้เฉพาะช่อง user_id ช่องอื่นเป็นของโปรแกรมส่งอีเมล
revoke all on public.reminders from anon, authenticated;
grant select (user_id), insert (user_id), delete on public.reminders to authenticated;
grant select, update, delete on public.reminders to service_role;

-- 4. แต่ละคนทำได้เฉพาะแถวของตัวเอง
create policy "read own reminder" on public.reminders
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "turn on own reminder" on public.reminders
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "turn off own reminder" on public.reminders
  for delete to authenticated using ((select auth.uid()) = user_id);
