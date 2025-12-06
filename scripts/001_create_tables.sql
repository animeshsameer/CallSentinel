-- Create scenarios table for training content
create table if not exists public.scenarios (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  transcript text not null,
  label text not null check (label in ('suspicious', 'benign', 'ambiguous')),
  detection_signals jsonb not null, -- {lexical: [], behavioral: [], prosodic_hint: []}
  explanation text not null,
  expected_action text not null,
  safety_note text not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create user profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text unique not null,
  is_admin boolean default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create user progress table for tracking completed scenarios
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  scenario_id uuid not null references public.scenarios(id) on delete cascade,
  user_label text, -- what the user guessed
  correct boolean, -- whether they guessed correctly
  completed_at timestamp with time zone default now(),
  unique(user_id, scenario_id)
);

-- Create detection history for admin tracking
create table if not exists public.detection_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  scenario_id uuid not null references public.scenarios(id) on delete cascade,
  detected_label text not null,
  confidence_score float not null,
  features_used jsonb,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.scenarios enable row level security;
alter table public.user_progress enable row level security;
alter table public.detection_history enable row level security;

-- RLS Policies for profiles
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- RLS Policies for scenarios (public read, admin write)
create policy "scenarios_select_public" on public.scenarios for select using (true);
create policy "scenarios_insert_admin" on public.scenarios for insert with check (
  exists(select 1 from public.profiles where id = auth.uid() and is_admin = true)
);
create policy "scenarios_update_admin" on public.scenarios for update using (
  exists(select 1 from public.profiles where id = auth.uid() and is_admin = true)
);
create policy "scenarios_delete_admin" on public.scenarios for delete using (
  exists(select 1 from public.profiles where id = auth.uid() and is_admin = true)
);

-- RLS Policies for user_progress
create policy "user_progress_select_own" on public.user_progress for select using (auth.uid() = user_id);
create policy "user_progress_insert_own" on public.user_progress for insert with check (auth.uid() = user_id);
create policy "user_progress_update_own" on public.user_progress for update using (auth.uid() = user_id);

-- RLS Policies for detection_history
create policy "detection_history_select_own" on public.detection_history for select using (auth.uid() = user_id or is_admin_user());
create policy "detection_history_insert_authenticated" on public.detection_history for insert with check (auth.uid() is not null);

-- Helper function for checking admin status
create or replace function is_admin_user()
returns boolean as $$
select exists(
  select 1 from public.profiles where id = auth.uid() and is_admin = true
);
$$ language sql security definer;

-- Trigger to auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.email)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
