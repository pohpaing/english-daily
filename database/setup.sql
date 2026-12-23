-- สร้างที่เก็บประวัติการเรียนใน Supabase (รันครั้งเดียวใน SQL Editor)
-- ไฟล์นี้ไม่มีความลับ เปิดสาธารณะได้

-- 1. ตารางคำตอบ: 1 แถวต่อการกดยืนยัน 1 ครั้ง
create table public.answers (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  question_id text not null check (char_length(question_id) <= 20),
  rule text not null check (char_length(rule) <= 50),
  answer text not null check (char_length(answer) <= 300),
  correct boolean not null,
  kind text not null check (kind in ('main', 'retry', 'test', 'review')),
  answered_at timestamptz not null,
  -- คนเดิม ข้อเดิม เวลาเดิม เก็บได้แถวเดียว จึงส่งซ้ำได้โดยข้อมูลไม่ซ้ำ
  primary key (user_id, question_id, answered_at)
);

-- 2. ตารางคะแนนแบบทดสอบ
create table public.tests (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson integer not null check (lesson > 0),
  score integer not null check (score >= 0),
  total integer not null check (total > 0),
  finished_at timestamptz not null,
  check (score <= total),
  primary key (user_id, lesson, finished_at)
);

-- 3. เปิดระบบป้องกันรายแถว (Row Level Security)
alter table public.answers enable row level security;
alter table public.tests enable row level security;

-- 4. คนที่ไม่ล็อกอิน (anon) ทำอะไรไม่ได้ คนที่ล็อกอินอ่าน เพิ่ม และลบได้
revoke all on public.answers, public.tests from anon, authenticated;
grant select, insert, delete on public.answers, public.tests to authenticated;

-- 5. แต่ละคนทำได้เฉพาะแถวของตัวเอง
create policy "read own answers" on public.answers
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own answers" on public.answers
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "delete own answers" on public.answers
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "read own tests" on public.tests
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own tests" on public.tests
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "delete own tests" on public.tests
  for delete to authenticated using ((select auth.uid()) = user_id);
