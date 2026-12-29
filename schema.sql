-- OMRAAN initial database schema
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'project_manager' check (role in ('admin','executive_viewer','project_manager','asset_manager','maintenance_officer','analyst')),
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  category text not null default 'مشروعات مدنية',
  region text,
  status text not null default 'planned' check (status in ('planned','in_progress','under_review','delayed','completed','suspended')),
  progress integer not null default 0 check (progress between 0 and 100),
  start_date date,
  expected_end_date date,
  description text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(),
  asset_code text not null unique,
  name text not null,
  category text not null,
  region text,
  condition text not null default 'good' check (condition in ('excellent','good','needs_inspection','requires_maintenance')),
  description text,
  project_id uuid references public.projects(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.maintenance_requests (
  id uuid primary key default gen_random_uuid(),
  request_code text not null unique,
  asset_id uuid references public.assets(id) on delete set null,
  category text not null,
  description text not null,
  priority text not null default 'medium' check (priority in ('low','medium','high','urgent')),
  status text not null default 'new' check (status in ('new','under_review','scheduled','in_progress','completed','cancelled')),
  expected_completion date,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.resource_records (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references public.assets(id) on delete cascade,
  resource_type text not null check (resource_type in ('water','energy')),
  quantity numeric(14,2) not null check (quantity >= 0),
  unit text not null,
  recorded_at date not null,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.assets enable row level security;
alter table public.maintenance_requests enable row level security;
alter table public.resource_records enable row level security;
alter table public.activity_logs enable row level security;

create or replace function public.current_user_role()
returns text language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid() $$;

create policy "Authenticated users can read own profile" on public.profiles
for select to authenticated using (id = auth.uid() or public.current_user_role() = 'admin');

create policy "Users can update own profile" on public.profiles
for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "Authenticated users read projects" on public.projects
for select to authenticated using (true);
create policy "Authorized users insert projects" on public.projects
for insert to authenticated with check (public.current_user_role() in ('admin','project_manager'));
create policy "Authorized users update projects" on public.projects
for update to authenticated using (public.current_user_role() in ('admin','project_manager'))
with check (public.current_user_role() in ('admin','project_manager'));
create policy "Admins archive/delete projects" on public.projects
for delete to authenticated using (public.current_user_role() = 'admin');

create policy "Authenticated users read assets" on public.assets
for select to authenticated using (true);
create policy "Asset managers manage assets" on public.assets
for all to authenticated using (public.current_user_role() in ('admin','asset_manager'))
with check (public.current_user_role() in ('admin','asset_manager'));

create policy "Authenticated users read maintenance" on public.maintenance_requests
for select to authenticated using (true);
create policy "Maintenance team manages requests" on public.maintenance_requests
for all to authenticated using (public.current_user_role() in ('admin','maintenance_officer'))
with check (public.current_user_role() in ('admin','maintenance_officer'));

create policy "Authenticated users read resource records" on public.resource_records
for select to authenticated using (true);
create policy "Analysts and admins manage resource records" on public.resource_records
for all to authenticated using (public.current_user_role() in ('admin','analyst'))
with check (public.current_user_role() in ('admin','analyst'));

create policy "Admins and users read activity" on public.activity_logs
for select to authenticated using (user_id = auth.uid() or public.current_user_role() = 'admin');
create policy "Authenticated users add activity" on public.activity_logs
for insert to authenticated with check (user_id = auth.uid());

-- Create a profile automatically when a new auth user is registered.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''));
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
