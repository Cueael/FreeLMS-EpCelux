create table if not exists public.student_achievement_records (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (length(trim(student_name)) between 1 and 160),
  ldapoints_delta integer not null check (ldapoints_delta <> 0),
  grade text check (grade is null or length(grade) <= 80),
  agenda text check (agenda is null or length(agenda) <= 1000),
  created_at timestamptz not null default now()
);

alter table public.student_achievement_records
  drop constraint if exists student_achievement_records_ldapoints_delta_check;

alter table public.student_achievement_records
  add constraint student_achievement_records_ldapoints_delta_check
  check (ldapoints_delta <> 0);

alter table public.student_achievement_records enable row level security;

grant select on public.student_achievement_records to anon, authenticated;
grant insert, update, delete on public.student_achievement_records to authenticated;

drop policy if exists "Anyone can view achievement records" on public.student_achievement_records;
drop policy if exists "Authorized staff can add achievement records" on public.student_achievement_records;
drop policy if exists "Authorized staff can edit achievement records" on public.student_achievement_records;
drop policy if exists "Authorized staff can delete achievement records" on public.student_achievement_records;

create policy "Anyone can view achievement records"
  on public.student_achievement_records
  for select
  to anon, authenticated
  using (true);

create policy "Authorized staff can add achievement records"
  on public.student_achievement_records
  for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'student_records_staff') = 'true');

create policy "Authorized staff can edit achievement records"
  on public.student_achievement_records
  for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'student_records_staff') = 'true')
  with check ((auth.jwt() -> 'app_metadata' ->> 'student_records_staff') = 'true');

create policy "Authorized staff can delete achievement records"
  on public.student_achievement_records
  for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'student_records_staff') = 'true');
