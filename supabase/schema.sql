-- NexByte Studio — Supabase Enquiries Table
-- Paste this into Supabase SQL Editor (https://supabase.com/dashboard) and click Run.

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 5 and 254),
  business_name text check (business_name is null or char_length(business_name) <= 160),
  project_type text not null check (char_length(trim(project_type)) between 2 and 120),
  budget_range text not null check (char_length(trim(budget_range)) between 2 and 80),
  description text not null check (char_length(trim(description)) between 15 and 3000),
  source text not null default 'nexabyte-studio-website'
);

-- Enable Row Level Security (RLS)
alter table public.enquiries enable row level security;

-- Public website visitors may ONLY insert new enquiries.
-- Nobody using the public anon key can read, update, or delete stored leads.
drop policy if exists "Allow public enquiry inserts" on public.enquiries;
create policy "Allow public enquiry inserts"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

-- Helpful index for reviewing recent enquiries in the Supabase Table Editor
create index if not exists idx_enquiries_created_at
  on public.enquiries (created_at desc);
