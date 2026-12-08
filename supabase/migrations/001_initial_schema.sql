-- TajweedBridge (جسر التجويد) — Production Schema & Hardened RLS Policies
-- Applied to Supabase project vtvkrdsrsqgumwhibkrp (migration: create_tajweed_bridge_schema)

create extension if not exists "pgcrypto";
create schema if not exists private;

-- 1. Teacher Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Quran Teacher',
  current_level integer not null default 1 check (current_level between 1 and 3),
  created_at timestamptz not null default now()
);

-- 2. Lesson & Quiz Progress
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed boolean not null default false,
  quiz_score integer check (quiz_score is null or (quiz_score between 0 and 100)),
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

-- 3. Verifiable Readiness Certificates
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  teacher_name text not null,
  certificate_code text not null unique,
  issued_at timestamptz not null default now()
);

-- Indexes for fast FK & lookup queries
create index if not exists idx_lesson_progress_user_id on public.lesson_progress(user_id);
create index if not exists idx_certificates_code on public.certificates(certificate_code);

-- Explicit Data API grants (paired with strict RLS below)
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
grant select on public.certificates to anon, authenticated;
grant insert, update on public.certificates to authenticated;

-- Enable Row Level Security (RLS) on every exposed table
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.certificates enable row level security;

-- Profiles RLS
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Lesson Progress RLS
drop policy if exists "Users can view own lesson progress" on public.lesson_progress;
create policy "Users can view own lesson progress"
  on public.lesson_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert own lesson progress" on public.lesson_progress;
create policy "Users can insert own lesson progress"
  on public.lesson_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own lesson progress" on public.lesson_progress;
create policy "Users can update own lesson progress"
  on public.lesson_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Certificates RLS: Public verification by certificate_code + owner-only writes
drop policy if exists "Public can verify certificates by code" on public.certificates;
create policy "Public can verify certificates by code"
  on public.certificates for select
  to anon, authenticated
  using (true);

drop policy if exists "Users can insert own certificate" on public.certificates;
create policy "Users can insert own certificate"
  on public.certificates for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own certificate" on public.certificates;
create policy "Users can update own certificate"
  on public.certificates for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Private auto-profile trigger function (not exposed via the Data API)
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, current_level)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1), 'Quran Teacher'),
    1
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure private.handle_new_user();
