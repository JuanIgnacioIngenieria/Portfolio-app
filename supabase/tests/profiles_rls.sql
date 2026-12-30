-- Run in the Supabase SQL editor after the migration. Everything is rolled back.
begin;

insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-4000-8000-000000000001', 'rls-a@example.com',
   '{"full_name":"User A","username":"rls_test_a","age":30}'),
  ('00000000-0000-4000-8000-000000000002', 'rls-b@example.com',
   '{"full_name":"User B","username":"rls_test_b","age":40}');

do $$
begin
  assert (select count(*) from public.profiles where username in ('rls_test_a', 'rls_test_b')) = 2,
    'the trigger creates the profiles';

  begin
    insert into auth.users (id, email, raw_user_meta_data) values
      ('00000000-0000-4000-8000-000000000003', 'rls-c@example.com', '{"username":"RLS_TEST_A"}');
    raise exception 'a repeated username was accepted';
  exception when unique_violation then null;
  end;

  begin
    insert into auth.users (id, email, raw_user_meta_data) values
      ('00000000-0000-4000-8000-000000000004', 'rls-d@example.com', '{"age":17}');
    raise exception 'an underage user was accepted';
  exception when check_violation then null;
  end;
end;
$$;

select set_config('request.jwt.claims',
  '{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated"}', true);
set local role authenticated;

do $$
declare
  affected integer;
begin
  assert (select array_agg(username::text) from public.profiles) = array['rls_test_a'],
    'a user only reads their own profile';

  update public.profiles set full_name = 'Changed';
  get diagnostics affected = row_count;
  assert affected = 1, 'a user only updates their own profile';

  begin
    update public.profiles set id = '00000000-0000-4000-8000-000000000002';
    raise exception 'a user changed the profile id';
  exception when insufficient_privilege then null;
  end;

  begin
    delete from public.profiles;
    raise exception 'a user deleted a profile';
  exception when insufficient_privilege then null;
  end;
end;
$$;

set local role anon;

do $$
begin
  perform 1 from public.profiles;
  raise exception 'anon can read profiles';
exception when insufficient_privilege then null;
end;
$$;

rollback;
