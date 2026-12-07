-- Appointments table for psychiatrist-doctor-website
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  patient_name text not null,
  patient_email text not null,
  patient_phone text not null,
  clinic_id text not null,
  clinic_name text not null,
  service_id text not null,
  service_name text not null,
  preferred_date date not null,
  preferred_time text not null,
  notes text default '',
  status text not null default 'pending',
  steps_status text not null default '',
  error_message text not null default 'N/A'
);

-- Enable Row Level Security
alter table public.appointments enable row level security;

-- Allow service role (used by Cloudflare Pages Function) full access
-- No public anon read/write access to protect patient privacy
create policy "Service role full access"
  on public.appointments
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
