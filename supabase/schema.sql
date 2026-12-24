-- Playvia Relational Database Schema (PostgreSQL / Supabase)

-- 1. User Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  username text unique not null,
  email text unique not null,
  avatar_url text,
  avatar_color text default '#3b5bdb',
  xp integer default 0,
  level integer default 1,
  streak_days integer default 0,
  role text default 'learner' check (role in ('learner', 'admin')),
  updated_at timestamptz default now()
);

-- 2. Civic Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  created_at timestamptz default now()
);

-- 3. Quiz Questions
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  difficulty text default 'Beginner' check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  prompt text not null,
  options jsonb not null,
  correct_index integer not null,
  explanation text,
  created_at timestamptz default now()
);

-- 4. Game Results (Quiz, True/False, Matching, Timed, Decisions)
create table if not exists public.game_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  game_type text not null,
  track_id text,
  score integer not null,
  max_score integer,
  xp_earned integer not null default 0,
  played_at timestamptz default now()
);

-- 5. Learning Progress
create table if not exists public.learning_progress (
  user_id uuid references public.profiles(id) on delete cascade,
  topic_id text not null,
  level text default 'beginner',
  completed boolean default false,
  updated_at timestamptz default now(),
  primary key (user_id, topic_id)
);

-- 6. Badges & User Achievements
create table if not exists public.user_badges (
  user_id uuid references public.profiles(id) on delete cascade,
  badge_id text not null,
  earned_at timestamptz default now(),
  primary key (user_id, badge_id)
);

-- 7. Leaderboard View
create or replace view public.leaderboard as
select
  id as user_id,
  username,
  full_name,
  avatar_url,
  xp,
  level,
  rank() over (order by xp desc) as position
from public.profiles;

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.game_results enable row level security;
alter table public.learning_progress enable row level security;
alter table public.user_badges enable row level security;

create policy "Users can view all profiles for leaderboard"
  on public.profiles for select using (true);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Users manage own game results"
  on public.game_results for all using (auth.uid() = user_id);

create policy "Users manage own learning progress"
  on public.learning_progress for all using (auth.uid() = user_id);

create policy "Users view own badges"
  on public.user_badges for select using (auth.uid() = user_id);
