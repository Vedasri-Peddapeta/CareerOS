-- CareerOS Initial Database Schema (Supabase PostgreSQL)
-- Covers all 16 core tables with foreign keys, timestamps, indexes, and Row Level Security.

create extension if not exists "uuid-ossp";

-- 1. profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null,
  college text not null default '',
  degree text not null default '',
  academic_stream text not null default 'Engineering',
  branch text not null default '',
  current_year text not null default '2nd Year',
  experience_level text not null default 'Beginner',
  preferred_industries text[] not null default '{}',
  weekly_learning_hours integer not null default 8,
  github_username text default '',
  linkedin_url text default '',
  portfolio_headline text default '',
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. skills
create table if not exists public.skills (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  category text not null default 'Core',
  status text not null check (status in ('known', 'in_progress', 'target', 'completed')) default 'known',
  proficiency integer not null check (proficiency between 0 and 100) default 50,
  evidence_count integer not null default 0,
  source text not null default 'onboarding',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, name)
);

-- 3. interests
create table if not exists public.interests (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic text not null,
  strength integer not null check (strength between 1 and 5) default 3,
  created_at timestamptz not null default now()
);

-- 4. career_goals
create table if not exists public.career_goals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null default 'Analytics & Data',
  target_timeline text not null default '6 months',
  is_primary boolean not null default true,
  rationale text default '',
  required_skills text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. career_recommendations
create table if not exists public.career_recommendations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null,
  match_score integer not null check (match_score between 0 and 100),
  description text not null,
  required_skills text[] not null default '{}',
  typical_responsibilities text[] not null default '{}',
  learning_path text[] not null default '{}',
  fit_reason text not null default '',
  suitable_streams text[] not null default '{}',
  is_saved boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. roadmaps
create table if not exists public.roadmaps (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  career_goal_id uuid references public.career_goals(id) on delete set null,
  title text not null,
  short_term_goal text not null,
  long_term_goal text not null,
  timeframe_weeks integer not null default 12,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. roadmap_tasks
create table if not exists public.roadmap_tasks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  roadmap_id uuid not null references public.roadmaps(id) on delete cascade,
  week_number integer not null default 1,
  title text not null,
  description text not null default '',
  task_type text not null check (task_type in ('learning', 'project', 'career', 'milestone')) default 'learning',
  related_skill text default '',
  status text not null check (status in ('pending', 'in_progress', 'completed')) default 'pending',
  priority text not null check (priority in ('high', 'medium', 'low')) default 'medium',
  estimated_hours integer not null default 3,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. learning_resources
create table if not exists public.learning_resources (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  provider text not null,
  resource_type text not null check (resource_type in ('course', 'documentation', 'video', 'interactive', 'guide')) default 'course',
  url text not null,
  skill_name text not null,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')) default 'Beginner',
  estimated_hours integer not null default 4,
  is_curated boolean not null default true,
  created_at timestamptz not null default now()
);

-- 9. learning_progress
create table if not exists public.learning_progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  resource_id uuid references public.learning_resources(id) on delete cascade,
  skill_name text not null,
  progress_percent integer not null check (progress_percent between 0 and 100) default 0,
  status text not null check (status in ('not_started', 'in_progress', 'completed')) default 'not_started',
  notes text default '',
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. projects
create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  summary text not null,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')) default 'Intermediate',
  status text not null check (status in ('recommended', 'in_progress', 'completed')) default 'recommended',
  tools_and_tech text[] not null default '{}',
  aligned_skills text[] not null default '{}',
  milestones jsonb not null default '[]'::jsonb,
  showcase_url text default '',
  github_repo_url text default '',
  impact_statement text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 11. opportunities
create table if not exists public.opportunities (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  organizer text not null,
  category text not null check (category in ('Hackathon', 'Competition', 'Workshop', 'Scholarship', 'Conference', 'Student Event')),
  deadline date,
  mode text not null check (mode in ('Online', 'In-Person', 'Hybrid')) default 'Online',
  location text not null default 'Remote',
  description text not null,
  eligibility text not null default 'All college students',
  relevant_streams text[] not null default '{}',
  url text not null default '',
  is_demo_listing boolean not null default true,
  bookmarked boolean not null default false,
  created_at timestamptz not null default now()
);

-- 12. applications (Internships, Jobs & Opportunity tracking)
create table if not exists public.applications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role_title text not null,
  company text not null,
  listing_type text not null check (listing_type in ('Internship', 'Full-Time', 'Fellowship', 'Opportunity')) default 'Internship',
  location text not null default 'Remote / Hybrid',
  required_skills text[] not null default '{}',
  status text not null check (status in ('saved', 'preparing', 'applied', 'interviewing', 'offer', 'archived')) default 'saved',
  notes text default '',
  applied_date date,
  is_demo_listing boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 13. resumes (Professional Identity)
create table if not exists public.resumes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  headline text not null default '',
  summary_bio text not null default '',
  elevator_pitch text not null default '',
  education jsonb not null default '[]'::jsonb,
  experiences jsonb not null default '[]'::jsonb,
  achievements jsonb not null default '[]'::jsonb,
  portfolio_notes text default '',
  linkedin_Checklist jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_id)
);

-- 14. career_assessments (Career DNA snapshots)
create table if not exists public.career_assessments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  overall_score integer not null check (overall_score between 0 and 100),
  dimensions jsonb not null default '{}'::jsonb,
  strengths text[] not null default '{}',
  focus_areas text[] not null default '{}',
  methodology_note text not null default 'Transparent unweighted/weighted readiness heuristic computed from profile, skills, projects, and roadmap progress.',
  created_at timestamptz not null default now()
);

-- 15. ai_conversations
create table if not exists public.ai_conversations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Career Agent Session',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 16. ai_messages
create table if not exists public.ai_messages (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  proposed_actions jsonb not null default '[]'::jsonb,
  is_demo_response boolean not null default false,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_skills_user on public.skills(user_id);
create index if not exists idx_interests_user on public.interests(user_id);
create index if not exists idx_career_goals_user on public.career_goals(user_id);
create index if not exists idx_career_recs_user on public.career_recommendations(user_id);
create index if not exists idx_roadmaps_user on public.roadmaps(user_id);
create index if not exists idx_roadmap_tasks_roadmap on public.roadmap_tasks(roadmap_id);
create index if not exists idx_roadmap_tasks_user on public.roadmap_tasks(user_id);
create index if not exists idx_learning_progress_user on public.learning_progress(user_id);
create index if not exists idx_projects_user on public.projects(user_id);
create index if not exists idx_applications_user on public.applications(user_id);
create index if not exists idx_career_assessments_user on public.career_assessments(user_id);
create index if not exists idx_ai_messages_conv on public.ai_messages(conversation_id);

-- Enable Row Level Security on all tables
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.interests enable row level security;
alter table public.career_goals enable row level security;
alter table public.career_recommendations enable row level security;
alter table public.roadmaps enable row level security;
alter table public.roadmap_tasks enable row level security;
alter table public.learning_resources enable row level security;
alter table public.learning_progress enable row level security;
alter table public.projects enable row level security;
alter table public.opportunities enable row level security;
alter table public.applications enable row level security;
alter table public.resumes enable row level security;
alter table public.career_assessments enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;

-- Ownership Policies
create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own skills" on public.skills
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own interests" on public.interests
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own career goals" on public.career_goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own career recommendations" on public.career_recommendations
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own roadmaps" on public.roadmaps
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own roadmap tasks" on public.roadmap_tasks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users read curated or own learning resources" on public.learning_resources
  for select using (is_curated = true or auth.uid() = user_id);
create policy "Users manage own learning resources" on public.learning_resources
  for insert with check (auth.uid() = user_id);
create policy "Users update own learning resources" on public.learning_resources
  for update using (auth.uid() = user_id);
create policy "Users delete own learning resources" on public.learning_resources
  for delete using (auth.uid() = user_id);

create policy "Users manage own learning progress" on public.learning_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own projects" on public.projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users read public or own opportunities" on public.opportunities
  for select using (user_id is null or auth.uid() = user_id);
create policy "Users manage own opportunities" on public.opportunities
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own applications" on public.applications
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own resume" on public.resumes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own assessments" on public.career_assessments
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own ai conversations" on public.ai_conversations
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own ai messages" on public.ai_messages
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
