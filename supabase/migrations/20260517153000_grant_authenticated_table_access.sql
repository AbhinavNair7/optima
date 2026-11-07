grant usage on schema public to authenticated;

grant select, insert, update, delete on table public.tests to authenticated;
grant select, insert, update, delete on table public.test_entries to authenticated;
