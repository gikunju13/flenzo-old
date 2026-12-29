create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  location text not null default '',
  starts_at timestamptz null,
  status text not null default 'planned' check (status in ('planned', 'confirmed', 'past')),
  image_url text not null default '',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.events enable row level security;

drop policy if exists "Public can read published events" on public.events;
drop policy if exists "Owners can read events" on public.events;
drop policy if exists "Owners can insert events" on public.events;
drop policy if exists "Owners can update events" on public.events;
drop policy if exists "Owners can delete events" on public.events;

create policy "Public can read published events"
  on public.events
  for select
  to anon, authenticated
  using (published = true);

create policy "Owners can read events"
  on public.events
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = auth.uid()
        and admin_users.role = 'owner'
    )
  );

create policy "Owners can insert events"
  on public.events
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = auth.uid()
        and admin_users.role = 'owner'
    )
  );

create policy "Owners can update events"
  on public.events
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = auth.uid()
        and admin_users.role = 'owner'
    )
  )
  with check (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = auth.uid()
        and admin_users.role = 'owner'
    )
  );

create policy "Owners can delete events"
  on public.events
  for delete
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where admin_users.user_id = auth.uid()
        and admin_users.role = 'owner'
    )
  );
