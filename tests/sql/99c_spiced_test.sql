-- Test: SPICED (spec 006) — lưu được qua quyền authenticated, chặn khoá lạ, ô quá dài, ngày sai; view có cột mới.
\set QUIET on
\o /dev/null
begin;
create function pg_temp.ok(cond boolean, msg text) returns void language plpgsql as $$
begin
  if cond is distinct from true then raise exception 'FAIL: %', msg; end if;
end $$;
create function pg_temp.rejects(sql text, msg text) returns void language plpgsql as $$
begin
  begin
    execute sql;
  exception when check_violation then return;
  end;
  raise exception 'FAIL: %', msg;
end $$;

insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000009c1', 'sp@example.com');
insert into public.companies (id, name, domain, segment) values
  ('9c000000-0000-0000-0000-000000000001', 'Đài Thử', 'daithu.vn', 'broadcaster');
insert into public.deals (id, company_id, stage) values
  ('9c100000-0000-0000-0000-000000000001', '9c000000-0000-0000-0000-000000000001', 'meeting');

select pg_temp.ok((select spiced = '{}'::jsonb from public.deals where id = '9c100000-0000-0000-0000-000000000001'), 'mặc định rỗng');

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000009c1","role":"authenticated"}', true);

update public.deals set spiced = '{"situation":"20 video/tháng","pain":"bị claim","impact":"","critical_event":"Ra mắt Tết","critical_date":"2027-01-15","decision":"Giám đốc kênh"}'
where id = '9c100000-0000-0000-0000-000000000001';
select pg_temp.ok((select spiced->>'pain' = 'bị claim' and spiced->>'critical_date' = '2027-01-15'
                   from public.deal_board where id = '9c100000-0000-0000-0000-000000000001'), 'lưu và đọc qua deal_board');

select pg_temp.rejects($q$update public.deals set spiced = '{"budget":"x"}' where id = '9c100000-0000-0000-0000-000000000001'$q$, 'chặn khoá lạ');
select pg_temp.rejects(format($q$update public.deals set spiced = %L where id = '9c100000-0000-0000-0000-000000000001'$q$,
  jsonb_build_object('pain', repeat('x', 501))), 'chặn ô quá 500 ký tự');
select pg_temp.rejects($q$update public.deals set spiced = '{"critical_date":"2027-02-30"}' where id = '9c100000-0000-0000-0000-000000000001'$q$, 'chặn ngày không có thật');
select pg_temp.rejects($q$update public.deals set spiced = '{"critical_date":"15/01/2027"}' where id = '9c100000-0000-0000-0000-000000000001'$q$, 'chặn ngày sai định dạng');
select pg_temp.rejects($q$update public.deals set spiced = '{"pain":1}' where id = '9c100000-0000-0000-0000-000000000001'$q$, 'chặn giá trị không phải chữ');
select pg_temp.rejects($q$update public.deals set spiced = '[]' where id = '9c100000-0000-0000-0000-000000000001'$q$, 'chặn mảng');
reset role;

-- anon không sửa được.
set local role anon;
do $$ begin
  begin
    update public.deals set spiced = '{}' where id = '9c100000-0000-0000-0000-000000000001';
    raise exception 'FAIL: anon sửa được spiced';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

rollback;
\o
\echo tests/sql/99c_spiced_test.sql: OK
