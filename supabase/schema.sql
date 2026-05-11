create extension if not exists "uuid-ossp";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  plan text not null default 'free',
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

create table public.teams (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.team_members (
  team_id uuid references public.teams(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  role text not null default 'editor',
  created_at timestamptz not null default now(),
  primary key (team_id, user_id)
);

create table public.projects (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  team_id uuid references public.teams(id) on delete set null,
  title text not null default 'Untitled design',
  thumbnail_url text,
  canvas jsonb not null default '{"background":"#ffffff","elements":[]}'::jsonb,
  is_public boolean not null default false,
  share_slug text unique,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table public.templates (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  category text not null,
  preview_url text,
  canvas jsonb not null,
  is_pro boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.project_collaborators (
  project_id uuid references public.projects(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  permission text not null default 'edit',
  created_at timestamptz not null default now(),
  primary key (project_id, user_id)
);

alter table public.profiles enable row level security;
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
alter table public.projects enable row level security;
alter table public.templates enable row level security;
alter table public.project_collaborators enable row level security;

create policy "read own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "read own projects" on public.projects
  for select using (
    owner_id = auth.uid()
    or is_public = true
    or exists (
      select 1 from public.project_collaborators c
      where c.project_id = projects.id and c.user_id = auth.uid()
    )
  );

create policy "create own projects" on public.projects
  for insert with check (owner_id = auth.uid());

create policy "update editable projects" on public.projects
  for update using (
    owner_id = auth.uid()
    or exists (
      select 1 from public.project_collaborators c
      where c.project_id = projects.id and c.user_id = auth.uid() and c.permission = 'edit'
    )
  );

create policy "read templates" on public.templates
  for select using (true);

create or replace function public.touch_project_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger touch_projects_updated_at
before update on public.projects
for each row execute function public.touch_project_updated_at();
