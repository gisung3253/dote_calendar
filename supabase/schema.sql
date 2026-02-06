-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (linked to auth.users)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  phone_model text default 'iphone-15',
  default_style text default 'days',
  show_study_hours boolean default false,
  background_url text,
  goal_start_date text,
  goal_deadline text,
  goal_title text,
  birthday text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Study logs table
create table public.study_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  date text not null,
  hours numeric(4,1) not null check (hours >= 0 and hours <= 24),
  created_at timestamptz default now(),
  unique(user_id, date)
);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.study_logs enable row level security;

-- Profiles policies
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Study logs policies
create policy "Users can view own logs" on public.study_logs
  for select using (auth.uid() = user_id);

create policy "Users can insert own logs" on public.study_logs
  for insert with check (auth.uid() = user_id);

create policy "Users can update own logs" on public.study_logs
  for update using (auth.uid() = user_id);

create policy "Users can delete own logs" on public.study_logs
  for delete using (auth.uid() = user_id);

-- Function to auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for auto-profile creation
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Index for study logs lookup
create index idx_study_logs_user_date on public.study_logs(user_id, date);
