-- ให้ผู้ใช้ลบบัญชีของตัวเองได้ (รันครั้งเดียวใน SQL Editor)
-- ลบได้เฉพาะคนที่ล็อกอินอยู่ อีเมลและประวัติทั้งหมดของคนนั้นจะหายไปด้วย

create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
