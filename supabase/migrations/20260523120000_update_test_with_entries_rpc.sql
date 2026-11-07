create or replace function public.update_test_with_entries(
  target_test_id uuid,
  next_test_date date,
  next_entries jsonb
)
returns void
language plpgsql
security invoker
set search_path = public
as $$
begin
  if not exists (
    select 1
    from public.tests
    where id = target_test_id
      and user_id = auth.uid()
  ) then
    raise exception 'Test not found';
  end if;

  update public.tests
  set test_date = next_test_date
  where id = target_test_id
    and user_id = auth.uid();

  delete from public.test_entries
  where test_id = target_test_id;

  insert into public.test_entries (test_id, marker_id, value, unit)
  select
    target_test_id,
    entry_item ->> 'marker_id',
    (entry_item ->> 'value')::numeric,
    entry_item ->> 'unit'
  from jsonb_array_elements(next_entries) as entry_item;
end;
$$;

grant execute on function public.update_test_with_entries(uuid, date, jsonb) to authenticated;

notify pgrst, 'reload schema';
