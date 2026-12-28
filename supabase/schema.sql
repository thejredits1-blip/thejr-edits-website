create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text,
  category text,
  description text,
  cover_url text,
  accent text default 'blue',
  initials text,
  published boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  service text,
  message text not null,
  created_at timestamptz default now()
);

alter table public.projects enable row level security;
alter table public.inquiries enable row level security;

create policy "Public can view published projects"
on public.projects for select
using (published = true);

create policy "Public can submit inquiries"
on public.inquiries for insert
with check (true);

-- Manage projects and inquiries from the Supabase dashboard initially.
-- Do not expose the Supabase service-role key in the browser.