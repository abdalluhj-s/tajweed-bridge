-- TajweedBridge (جسر التجويد) — Migration 002: Admin Role, CMS Custom Lessons & Admin RLS Policies
-- Safe to run on Supabase project vtvkrdsrsqgumwhibkrp or any fresh Supabase instance after 001_initial_schema.sql.

-- 1. Extend public.profiles with role, email, phone, and admin notes
alter table public.profiles
  add column if not exists email text,
  add column if not exists role text not null default 'teacher' check (role in ('teacher', 'admin')),
  add column if not exists phone text,
  add column if not exists notes text;

-- Keep profiles.email in sync for existing users
update public.profiles p
set email = u.email
from auth.users u
where p.id = u.id and p.email is null;

-- Update auto-profile trigger so new signups populate email as well
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, current_level, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1), 'Quran Teacher'),
    1,
    'teacher'
  )
  on conflict (id) do update
  set email = coalesce(public.profiles.email, excluded.email);
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public;

-- 2. Allow admin-issued custom certificates without requiring an auth.users row
alter table public.certificates
  alter column user_id drop not null;

-- 3. Create public.custom_lessons for dynamic CMS lessons & Academy Interview Q&As
create table if not exists public.custom_lessons (
  id uuid primary key default gen_random_uuid(),
  level integer not null check (level between 1 and 3),
  title_ar text not null,
  title_en text not null,
  content_json jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_custom_lessons_level_published
  on public.custom_lessons(level, is_published);

-- Explicit Data API grants
grant select on public.custom_lessons to anon, authenticated;
grant insert, update, delete on public.custom_lessons to authenticated;
grant delete on public.profiles to authenticated;
grant delete on public.lesson_progress to authenticated;
grant delete on public.certificates to authenticated;

alter table public.custom_lessons enable row level security;

-- 4. Non-recursive Admin Helper Function (in private schema, safe against RLS recursion)
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to authenticated;

-- 5. Admin & Public RLS Policies

-- custom_lessons: Anyone can read published lessons; admins manage all
drop policy if exists "Anyone can view published custom lessons" on public.custom_lessons;
create policy "Anyone can view published custom lessons"
  on public.custom_lessons for select
  to anon, authenticated
  using (is_published = true or private.is_admin());

drop policy if exists "Admins can insert custom lessons" on public.custom_lessons;
create policy "Admins can insert custom lessons"
  on public.custom_lessons for insert
  to authenticated
  with check (private.is_admin());

drop policy if exists "Admins can update custom lessons" on public.custom_lessons;
create policy "Admins can update custom lessons"
  on public.custom_lessons for update
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

drop policy if exists "Admins can delete custom lessons" on public.custom_lessons;
create policy "Admins can delete custom lessons"
  on public.custom_lessons for delete
  to authenticated
  using (private.is_admin());

-- profiles: Admin full access
drop policy if exists "Admins can view all profiles" on public.profiles;
create policy "Admins can view all profiles"
  on public.profiles for select
  to authenticated
  using (private.is_admin());

drop policy if exists "Admins can update all profiles" on public.profiles;
create policy "Admins can update all profiles"
  on public.profiles for update
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

drop policy if exists "Admins can delete profiles" on public.profiles;
create policy "Admins can delete profiles"
  on public.profiles for delete
  to authenticated
  using (private.is_admin());

-- lesson_progress: Admin full access
drop policy if exists "Admins can view all lesson progress" on public.lesson_progress;
create policy "Admins can view all lesson progress"
  on public.lesson_progress for select
  to authenticated
  using (private.is_admin());

drop policy if exists "Admins can insert any lesson progress" on public.lesson_progress;
create policy "Admins can insert any lesson progress"
  on public.lesson_progress for insert
  to authenticated
  with check (private.is_admin());

drop policy if exists "Admins can update any lesson progress" on public.lesson_progress;
create policy "Admins can update any lesson progress"
  on public.lesson_progress for update
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

drop policy if exists "Admins can delete any lesson progress" on public.lesson_progress;
create policy "Admins can delete any lesson progress"
  on public.lesson_progress for delete
  to authenticated
  using (private.is_admin());

-- certificates: Admin full access
drop policy if exists "Admins can insert any certificate" on public.certificates;
create policy "Admins can insert any certificate"
  on public.certificates for insert
  to authenticated
  with check (private.is_admin());

drop policy if exists "Admins can update any certificate" on public.certificates;
create policy "Admins can update any certificate"
  on public.certificates for update
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

drop policy if exists "Admins can delete any certificate" on public.certificates;
create policy "Admins can delete any certificate"
  on public.certificates for delete
  to authenticated
  using (private.is_admin());
