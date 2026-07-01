-- Orient Gümrük Müşavirliği müşteri portalı başlangıç şeması
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tax_no text,
  created_at timestamptz default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  full_name text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz default now()
);

create table if not exists public.customs_files (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  file_no text not null,
  declaration_no text,
  operation_type text not null,
  status text not null,
  missing_documents text,
  last_update timestamptz default now(),
  raw_source jsonb default '{}'::jsonb,
  unique(company_id, file_no)
);

create table if not exists public.file_events (
  id uuid primary key default gen_random_uuid(),
  file_id uuid not null references public.customs_files(id) on delete cascade,
  status text not null,
  note text,
  created_at timestamptz default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  file_id uuid not null references public.customs_files(id) on delete cascade,
  title text not null,
  storage_path text not null,
  created_at timestamptz default now()
);

alter table public.companies enable row level security;
alter table public.profiles enable row level security;
alter table public.customs_files enable row level security;
alter table public.file_events enable row level security;
alter table public.documents enable row level security;

create or replace function public.current_company_id()
returns uuid language sql security definer stable as $$
  select company_id from public.profiles where id = auth.uid();
$$;

create or replace function public.is_admin()
returns boolean language sql security definer stable as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create policy "companies own or admin" on public.companies
for select using (id = public.current_company_id() or public.is_admin());

create policy "profiles self or admin" on public.profiles
for select using (id = auth.uid() or public.is_admin());

create policy "files own company or admin" on public.customs_files
for select using (company_id = public.current_company_id() or public.is_admin());

create policy "events own company or admin" on public.file_events
for select using (
  exists(select 1 from public.customs_files f where f.id = file_id and (f.company_id = public.current_company_id() or public.is_admin()))
);

create policy "documents own company or admin" on public.documents
for select using (
  exists(select 1 from public.customs_files f where f.id = file_id and (f.company_id = public.current_company_id() or public.is_admin()))
);

-- Admin yazma politikaları
create policy "admin manage companies" on public.companies for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage files" on public.customs_files for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage events" on public.file_events for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage documents" on public.documents for all using (public.is_admin()) with check (public.is_admin());
