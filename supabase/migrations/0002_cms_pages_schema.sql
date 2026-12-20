-- Optional CMS tables extending 0001_initial_schema.sql for cloud persistence.
create table if not exists public.cms_pages (
  slug text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

create table if not exists public.cms_blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Operations',
  author text not null default 'SalonSupply',
  excerpt text not null default '',
  content text not null default '',
  image_url text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.cms_careers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  department text not null,
  location text not null,
  employment_type text not null default 'Full-time',
  experience text not null default '1-2 years',
  description text not null default '',
  requirements text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.cms_job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.cms_careers(id) on delete set null,
  job_title text not null,
  full_name text not null,
  email text not null,
  phone text,
  portfolio_url text,
  cover_note text,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

create table if not exists public.cms_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  company text,
  subject text,
  message text not null,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

alter table public.cms_pages enable row level security;
alter table public.cms_blogs enable row level security;
alter table public.cms_careers enable row level security;
alter table public.cms_job_applications enable row level security;
alter table public.cms_enquiries enable row level security;

create policy "cms_pages_public_read" on public.cms_pages
for select to anon, authenticated using (true);
create policy "cms_pages_admin_write" on public.cms_pages
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "cms_blogs_public_read" on public.cms_blogs
for select to anon, authenticated using (published = true or public.is_admin());
create policy "cms_blogs_admin_write" on public.cms_blogs
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "cms_careers_public_read" on public.cms_careers
for select to anon, authenticated using (active = true or public.is_admin());
create policy "cms_careers_admin_write" on public.cms_careers
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "cms_apps_public_insert" on public.cms_job_applications
for insert to anon, authenticated with check (true);
create policy "cms_apps_admin_all" on public.cms_job_applications
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "cms_enquiries_public_insert" on public.cms_enquiries
for insert to anon, authenticated with check (true);
create policy "cms_enquiries_admin_all" on public.cms_enquiries
for all to authenticated using (public.is_admin()) with check (public.is_admin());
