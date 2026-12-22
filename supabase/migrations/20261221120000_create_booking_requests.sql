-- Booking requests submitted from the website contact form.
create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 5 and 200),
  phone text check (char_length(phone) <= 30),
  service text not null check (char_length(service) <= 80),
  package text check (char_length(package) <= 80),
  budget text check (char_length(budget) <= 40),
  song_link text check (char_length(song_link) <= 500),
  message text not null check (char_length(message) between 10 and 4000),
  status text not null default 'new' check (status in ('new', 'contacted', 'booked', 'closed'))
);

comment on table public.booking_requests is 'Website booking/contact form submissions';

-- Visitors may submit requests but can never read, change or delete them.
alter table public.booking_requests enable row level security;

revoke all on public.booking_requests from anon, authenticated;
grant insert (name, email, phone, service, package, budget, song_link, message)
  on public.booking_requests to anon;

create policy "Anyone can submit a booking request"
  on public.booking_requests
  for insert
  to anon
  with check (status = 'new');

create index if not exists booking_requests_created_at_idx
  on public.booking_requests (created_at desc);
