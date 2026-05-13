-- Inkaa Campus Phase 1 foundation schema
-- Run this in Supabase SQL editor or via Supabase CLI migrations.

create extension if not exists "pgcrypto";

do $$ begin
  create type public.campus_role as enum (
    'super_admin',
    'school_admin',
    'principal',
    'teacher',
    'accountant',
    'parent',
    'student'
  );
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.subscription_status as enum ('trialing', 'active', 'past_due', 'cancelled');
exception when duplicate_object then null;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  legal_name text,
  email text,
  phone text,
  website text,
  address jsonb not null default '{}'::jsonb,
  settings jsonb not null default '{}'::jsonb,
  owner_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  name text not null,
  code text not null,
  address jsonb not null default '{}'::jsonb,
  phone text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (school_id, code)
);

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  school_id uuid references public.schools(id) on delete set null,
  branch_id uuid references public.branches(id) on delete set null,
  email text not null,
  role public.campus_role not null default 'school_admin',
  is_active boolean not null default true,
  last_seen_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  school_id uuid references public.schools(id) on delete set null,
  branch_id uuid references public.branches(id) on delete set null,
  role public.campus_role not null default 'school_admin',
  email text,
  full_name text,
  avatar_url text,
  phone text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.parents (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  email text,
  phone text,
  relation text,
  address jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.teachers (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  employee_code text,
  full_name text not null,
  email text,
  phone text,
  department text,
  joining_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (school_id, employee_code)
);

create table if not exists public.classrooms (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  name text not null,
  grade_level text not null,
  academic_year text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (school_id, branch_id, grade_level, academic_year)
);

create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  teacher_id uuid references public.teachers(id) on delete set null,
  name text not null,
  capacity integer not null default 40,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (classroom_id, name)
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  section_id uuid references public.sections(id) on delete set null,
  admission_no text not null,
  roll_no text,
  first_name text not null,
  last_name text,
  dob date,
  gender text,
  status text not null default 'active',
  metadata jsonb not null default '{}'::jsonb,
  admitted_at date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (school_id, admission_no)
);

create table if not exists public.student_parents (
  student_id uuid not null references public.students(id) on delete cascade,
  parent_id uuid not null references public.parents(id) on delete cascade,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (student_id, parent_id)
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  section_id uuid references public.sections(id) on delete set null,
  attendance_date date not null,
  status text not null check (status in ('present', 'absent', 'late', 'excused')),
  marked_by uuid references auth.users(id) on delete set null,
  remarks text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (student_id, attendance_date)
);

create table if not exists public.fees (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  title text not null,
  amount numeric(12,2) not null check (amount >= 0),
  due_date date not null,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  fee_id uuid references public.fees(id) on delete set null,
  student_id uuid references public.students(id) on delete set null,
  amount numeric(12,2) not null check (amount >= 0),
  currency text not null default 'INR',
  provider text not null default 'razorpay',
  provider_order_id text,
  provider_payment_id text,
  status text not null default 'created',
  paid_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  section_id uuid references public.sections(id) on delete set null,
  title text not null,
  subject text,
  exam_date date not null,
  max_marks numeric(8,2) not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  section_id uuid references public.sections(id) on delete set null,
  teacher_id uuid references public.teachers(id) on delete set null,
  title text not null,
  subject text,
  instructions text,
  due_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  plan text not null default 'starter',
  status public.subscription_status not null default 'trialing',
  razorpay_customer_id text,
  razorpay_subscription_id text,
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete set null,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_table text not null,
  entity_id uuid,
  before_data jsonb,
  after_data jsonb,
  ip_address inet,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_usage_logs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  feature text not null,
  model text,
  prompt_tokens integer not null default 0,
  completion_tokens integer not null default 0,
  cost_usd numeric(10,4) not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.current_school_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select school_id from public.profiles where id = auth.uid() and deleted_at is null
$$;

create or replace function public.current_role()
returns public.campus_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid() and deleted_at is null
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_role() = 'super_admin', false)
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role public.campus_role := coalesce((new.raw_user_meta_data->>'role')::public.campus_role, 'school_admin');
begin
  insert into public.profiles (id, email, full_name, phone, role, metadata)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    new.raw_user_meta_data->>'phone',
    requested_role,
    new.raw_user_meta_data
  )
  on conflict (id) do update set
    full_name = excluded.full_name,
    phone = excluded.phone,
    role = excluded.role,
    metadata = excluded.metadata,
    updated_at = now();

  insert into public.users (id, email, role)
  values (new.id, new.email, requested_role)
  on conflict (id) do update set
    email = excluded.email,
    role = excluded.role,
    updated_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'schools','branches','users','profiles','parents','teachers','classrooms','sections',
    'students','attendance','fees','payments','exams','assignments','subscriptions'
  ]
  loop
    execute format('drop trigger if exists set_%I_updated_at on public.%I', table_name, table_name);
    execute format('create trigger set_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()', table_name, table_name);
  end loop;
end $$;

create index if not exists idx_branches_school on public.branches(school_id) where deleted_at is null;
create index if not exists idx_users_school_role on public.users(school_id, role) where deleted_at is null;
create index if not exists idx_profiles_school_role on public.profiles(school_id, role) where deleted_at is null;
create index if not exists idx_students_school_section on public.students(school_id, section_id) where deleted_at is null;
create index if not exists idx_attendance_school_date on public.attendance(school_id, attendance_date) where deleted_at is null;
create index if not exists idx_fees_school_status_due on public.fees(school_id, status, due_date) where deleted_at is null;
create index if not exists idx_payments_school_paid_at on public.payments(school_id, paid_at desc) where deleted_at is null;
create index if not exists idx_audit_logs_school_created on public.audit_logs(school_id, created_at desc);
create index if not exists idx_ai_usage_school_created on public.ai_usage_logs(school_id, created_at desc);

alter table public.schools enable row level security;
alter table public.branches enable row level security;
alter table public.users enable row level security;
alter table public.profiles enable row level security;
alter table public.parents enable row level security;
alter table public.teachers enable row level security;
alter table public.classrooms enable row level security;
alter table public.sections enable row level security;
alter table public.students enable row level security;
alter table public.student_parents enable row level security;
alter table public.attendance enable row level security;
alter table public.fees enable row level security;
alter table public.payments enable row level security;
alter table public.exams enable row level security;
alter table public.assignments enable row level security;
alter table public.subscriptions enable row level security;
alter table public.audit_logs enable row level security;
alter table public.ai_usage_logs enable row level security;

create policy "profiles_select_own_or_school" on public.profiles
  for select using (id = auth.uid() or public.is_super_admin() or school_id = public.current_school_id());

create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

create policy "schools_tenant_select" on public.schools
  for select using (public.is_super_admin() or id = public.current_school_id() or owner_id = auth.uid());

create policy "schools_admin_update" on public.schools
  for update using (public.is_super_admin() or (id = public.current_school_id() and public.current_role() in ('school_admin','principal')))
  with check (public.is_super_admin() or id = public.current_school_id());

create policy "tenant_select_branches" on public.branches
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_users" on public.users
  for select using (public.is_super_admin() or id = auth.uid() or school_id = public.current_school_id());
create policy "tenant_select_parents" on public.parents
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_teachers" on public.teachers
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_classrooms" on public.classrooms
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_sections" on public.sections
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_students" on public.students
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_attendance" on public.attendance
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_fees" on public.fees
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_payments" on public.payments
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_exams" on public.exams
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_assignments" on public.assignments
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_subscriptions" on public.subscriptions
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_audit_logs" on public.audit_logs
  for select using (public.is_super_admin() or school_id = public.current_school_id());
create policy "tenant_select_ai_usage_logs" on public.ai_usage_logs
  for select using (public.is_super_admin() or school_id = public.current_school_id() or user_id = auth.uid());

create policy "admin_write_branches" on public.branches
  for all using (public.is_super_admin() or (school_id = public.current_school_id() and public.current_role() in ('school_admin','principal')))
  with check (public.is_super_admin() or school_id = public.current_school_id());

create policy "admin_write_core_records" on public.students
  for all using (public.is_super_admin() or (school_id = public.current_school_id() and public.current_role() in ('school_admin','principal','teacher')))
  with check (public.is_super_admin() or school_id = public.current_school_id());

create policy "admin_write_attendance" on public.attendance
  for all using (public.is_super_admin() or (school_id = public.current_school_id() and public.current_role() in ('school_admin','principal','teacher')))
  with check (public.is_super_admin() or school_id = public.current_school_id());

create policy "finance_write_fees" on public.fees
  for all using (public.is_super_admin() or (school_id = public.current_school_id() and public.current_role() in ('school_admin','principal','accountant')))
  with check (public.is_super_admin() or school_id = public.current_school_id());

create policy "finance_write_payments" on public.payments
  for all using (public.is_super_admin() or (school_id = public.current_school_id() and public.current_role() in ('school_admin','principal','accountant')))
  with check (public.is_super_admin() or school_id = public.current_school_id());
