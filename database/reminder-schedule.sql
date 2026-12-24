-- ตั้งเวลาส่งอีเมลเตือนทุกวัน 1 ทุ่ม (รันหลัง reminder-email.sql แก้แล้วรันซ้ำได้)
-- ก่อนรัน: เก็บรหัสสั่งส่งไว้ใน Vault ชื่อ remind_key
-- ไฟล์นี้ไม่มีความลับ ห้ามพิมพ์รหัสสั่งส่งลงไฟล์นี้

-- 1. เปิดเครื่องมือ 2 ตัว: pg_cron ทำงานตามเวลา, pg_net เรียกที่อยู่เว็บจากฐานข้อมูล
create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net with schema extensions;

-- 2. คำสั่งเรียกโปรแกรมส่งอีเมล (server/remind.ts) คนทั่วไปเรียกไม่ได้
create or replace function public.reminder_run()
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  code text := (select decrypted_secret from vault.decrypted_secrets where name = 'remind_key');
begin
  if code is null then
    raise exception 'ยังไม่มี remind_key ใน Vault';
  end if;
  return net.http_post(
    url := 'https://jufbujiuyxrdrvgifykr.supabase.co/functions/v1/remind',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-remind-key', trim(code)),
    body := '{}'::jsonb,
    timeout_milliseconds := 120000
  );
end;
$$;

revoke execute on function public.reminder_run() from public, anon, authenticated;

-- 3. ตั้งเวลา: นาที ชั่วโมง วัน เดือน วันในสัปดาห์ (* คือทุก ๆ)
--    นับตามเวลาสากลซึ่งช้ากว่าไทย 7 ชั่วโมง 12 นาฬิกาสากล = 1 ทุ่มไทย
select cron.schedule('remind-daily', '0 12 * * *', 'select public.reminder_run()');
