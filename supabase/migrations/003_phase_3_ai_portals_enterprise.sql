-- Inkaa Campus Phase 3: AI systems, portals, communications, enterprise features.

create table if not exists public.ai_workflows (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete cascade,
  name text not null,
  feature_key text not null,
  status text not null default 'active',
  prompt_template text,
  guardrails jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.ai_recommendations (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  feature_key text not null,
  entity_type text,
  entity_id uuid,
  title text not null,
  summary text not null,
  confidence numeric(5,2),
  priority text not null default 'medium',
  status text not null default 'open',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.ai_student_risk_scores (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  risk_type text not null,
  score numeric(5,2) not null,
  factors jsonb not null default '[]'::jsonb,
  recommended_actions jsonb not null default '[]'::jsonb,
  computed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.ai_admission_reviews (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete cascade,
  applicant_name text not null,
  recommended_class text,
  risk_score numeric(5,2),
  document_status text not null default 'pending',
  recommendation jsonb not null default '{}'::jsonb,
  status text not null default 'review',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.portal_notifications (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  recipient_id uuid references auth.users(id) on delete cascade,
  title text not null,
  body text not null,
  notification_type text not null default 'info',
  read_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.parent_teacher_chats (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  parent_id uuid references public.parents(id) on delete cascade,
  teacher_id uuid references public.teachers(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  subject text not null,
  status text not null default 'open',
  last_message_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  thread_id uuid references public.parent_teacher_chats(id) on delete cascade,
  sender_id uuid references auth.users(id) on delete set null,
  body text not null,
  moderation_status text not null default 'approved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.lms_assignments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  section_id uuid references public.sections(id) on delete set null,
  teacher_id uuid references public.teachers(id) on delete set null,
  title text not null,
  content text,
  due_at timestamptz,
  status text not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.lms_quizzes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  assignment_id uuid references public.lms_assignments(id) on delete cascade,
  title text not null,
  questions jsonb not null default '[]'::jsonb,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.video_classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  section_id uuid references public.sections(id) on delete set null,
  provider text not null default 'zoom',
  meeting_url text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  recording_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.internal_messages (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  sender_id uuid references auth.users(id) on delete set null,
  recipient_id uuid references auth.users(id) on delete set null,
  subject text,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  title text not null,
  body text not null,
  audience text not null default 'all',
  channels text[] not null default array['push'],
  scheduled_at timestamptz,
  published_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.parent_teacher_meetings (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  parent_id uuid references public.parents(id) on delete set null,
  teacher_id uuid references public.teachers(id) on delete set null,
  scheduled_at timestamptz not null,
  meeting_url text,
  status text not null default 'scheduled',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.notification_deliveries (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete cascade,
  channel text not null,
  recipient_type text not null,
  recipient_id uuid,
  template_key text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'queued',
  provider_message_id text,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.syllabus_trackers (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  section_id uuid references public.sections(id) on delete set null,
  subject text not null,
  total_units integer not null default 0,
  completed_units integer not null default 0,
  status text not null default 'on_track',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.curriculum_maps (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  academic_year text not null,
  subject text not null,
  map_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.conduct_logs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  incident_type text not null,
  severity text not null default 'low',
  notes text,
  action_taken text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.placements (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid references public.students(id) on delete set null,
  organization text not null,
  role text,
  status text not null default 'pipeline',
  package_amount numeric(12,2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.alumni_profiles (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid references public.students(id) on delete set null,
  full_name text not null,
  graduation_year text,
  current_org text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.classroom_bookings (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  room_id uuid references public.rooms(id) on delete set null,
  booked_by uuid references auth.users(id) on delete set null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  purpose text,
  status text not null default 'confirmed',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  asset_tag text not null,
  name text not null,
  category text,
  location text,
  status text not null default 'active',
  purchase_value numeric(12,2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (school_id, asset_tag)
);

create table if not exists public.visitor_management_logs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  visitor_name text not null,
  phone text,
  purpose text,
  host_user_id uuid references auth.users(id) on delete set null,
  check_in_at timestamptz not null default now(),
  check_out_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.cafeteria_orders (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid references public.students(id) on delete set null,
  items jsonb not null default '[]'::jsonb,
  amount numeric(10,2) not null default 0,
  status text not null default 'ordered',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.lost_found_items (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'found',
  claimed_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.government_reports (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  report_type text not null,
  period text not null,
  status text not null default 'draft',
  payload jsonb not null default '{}'::jsonb,
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.accreditation_records (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  framework text not null,
  criterion text not null,
  evidence_url text,
  status text not null default 'collecting',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.rti_requests (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  request_no text not null,
  requester_name text not null,
  due_date date not null,
  status text not null default 'open',
  response text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.grant_funding_trackers (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  grant_name text not null,
  amount numeric(14,2) not null default 0,
  status text not null default 'pipeline',
  due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.integration_connections (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete cascade,
  provider text not null,
  status text not null default 'draft',
  credentials_ref text,
  settings jsonb not null default '{}'::jsonb,
  last_sync_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.integration_sync_jobs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete cascade,
  provider text not null,
  sync_type text not null,
  status text not null default 'queued',
  payload jsonb not null default '{}'::jsonb,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.platform_health_checks (
  id uuid primary key default gen_random_uuid(),
  component text not null,
  status text not null default 'healthy',
  latency_ms integer,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'ai_workflows','ai_recommendations','ai_student_risk_scores','ai_admission_reviews',
    'portal_notifications','parent_teacher_chats','chat_messages','lms_assignments','lms_quizzes','video_classes',
    'internal_messages','announcements','parent_teacher_meetings','notification_deliveries',
    'syllabus_trackers','curriculum_maps','conduct_logs','placements','alumni_profiles',
    'classroom_bookings','assets','visitor_management_logs','cafeteria_orders','lost_found_items',
    'government_reports','accreditation_records','rti_requests','grant_funding_trackers',
    'integration_connections','integration_sync_jobs'
  ]
  loop
    execute format('alter table public.%I enable row level security', table_name);
    execute format('drop trigger if exists set_%I_updated_at on public.%I', table_name, table_name);
    execute format('create trigger set_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()', table_name, table_name);
    execute format('create index if not exists idx_%I_school on public.%I(school_id) where deleted_at is null', table_name, table_name);
    execute format('create policy tenant_select_%I on public.%I for select using (public.is_super_admin() or school_id = public.current_school_id())', table_name, table_name);
    execute format('create policy tenant_write_%I on public.%I for all using (public.is_super_admin() or school_id = public.current_school_id()) with check (public.is_super_admin() or school_id = public.current_school_id())', table_name, table_name);
  end loop;
end $$;

alter table public.platform_health_checks enable row level security;
create policy platform_health_super_admin on public.platform_health_checks
  for select using (public.is_super_admin());

create index if not exists idx_ai_recommendations_school_priority on public.ai_recommendations(school_id, priority, created_at desc) where deleted_at is null;
create index if not exists idx_ai_risk_scores_student on public.ai_student_risk_scores(student_id, computed_at desc) where deleted_at is null;
create index if not exists idx_notifications_recipient on public.portal_notifications(recipient_id, read_at, created_at desc) where deleted_at is null;
create index if not exists idx_announcements_school_published on public.announcements(school_id, published_at desc) where deleted_at is null;
create index if not exists idx_integration_jobs_provider on public.integration_sync_jobs(provider, created_at desc) where deleted_at is null;

