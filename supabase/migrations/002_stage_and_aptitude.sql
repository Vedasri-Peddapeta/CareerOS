-- CareerOS Migration 002: Education Stage & Aptitude Assessment Support
alter table public.profiles
  add column if not exists education_stage text not null default 'Undergraduate';

alter table public.profiles
  add column if not exists aptitude_result jsonb;
