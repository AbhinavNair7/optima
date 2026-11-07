create table tests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  test_date date not null,
  created_at timestamptz not null default now()
);
create table test_entries (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references tests(id) on delete cascade,
  marker_id text not null,
  value numeric not null,
  unit text not null
);
alter table tests enable row level security;
alter table test_entries enable row level security;
create policy "users own tests" on tests for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own entries" on test_entries for all using (
  exists (select 1 from tests where tests.id = test_entries.test_id and tests.user_id = auth.uid())
) with check (
  exists (select 1 from tests where tests.id = test_entries.test_id and tests.user_id = auth.uid())
);
