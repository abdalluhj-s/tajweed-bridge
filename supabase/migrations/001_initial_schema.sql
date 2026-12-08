-- TajweedBridge (جسر التجويد) — Initial Supabase Schema & RLS Policies
-- Matches exact production requirements: profiles, lesson_progress, certificates.

create extension if not exists "pgcrypto";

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

-- Indexes for fast lookups & public certificate verification
create index if not exists idx_lesson_progress_user_id on public.lesson_progress(user_id);
create index if not exists idx_certificates_code on public.certificates(certificate_code);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.certificates enable row level security;

-- Profiles RLS: Authenticated users can read/insert/update their own profile
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Lesson Progress RLS: Authenticated users manage their own progress rows
drop policy if exists "Users can view own lesson progress" on public.lesson_progress;
create policy "Users can view own lesson progress"
  on public.lesson_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own lesson progress" on public.lesson_progress;
create policy "Users can insert own lesson progress"
  on public.lesson_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own lesson progress" on public.lesson_progress;
create policy "Users can update own lesson progress"
  on public.lesson_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Certificates RLS:
--   a) Public read access by certificate_code so academies & students can verify credentials
--   b) Authenticated users can issue/update their own certificate record
drop policy if exists "Public can verify certificates by code" on public.certificates;
create policy "Public can verify certificates by code"
  on public.certificates for select
  using (true);

drop policy if exists "Users can insert own certificate" on public.certificates;
create policy "Users can insert own certificate"
  on public.certificates for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own certificate" on public.certificates;
create policy "Users can update own certificate"
  on public.certificates for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Auto-create profile trigger when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
