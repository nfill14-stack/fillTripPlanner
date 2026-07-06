create table if not exists planner_items (
  id text primary key,
  type text not null check (type in ('meal', 'grocery', 'supply', 'schedule_note')),
  title text not null,
  details text default '',
  day text default '',
  meal text default '',
  category text default '',
  owner text default '',
  status text default '',
  bring_or_buy text default '',
  created_by text default '',
  updated_by text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists planner_items_type_idx on planner_items (type);
create index if not exists planner_items_day_idx on planner_items (day);

create table if not exists family_profiles (
  name text primary key,
  last_seen_at timestamptz default now()
);

alter table planner_items enable row level security;
alter table family_profiles enable row level security;

create policy "planner_items_public_read" on planner_items
  for select using (true);

create policy "planner_items_public_insert" on planner_items
  for insert with check (true);

create policy "planner_items_public_update" on planner_items
  for update using (true);

create policy "planner_items_public_delete" on planner_items
  for delete using (true);

create policy "family_profiles_public_read" on family_profiles
  for select using (true);

create policy "family_profiles_public_upsert" on family_profiles
  for insert with check (true);

create policy "family_profiles_public_update" on family_profiles
  for update using (true);
