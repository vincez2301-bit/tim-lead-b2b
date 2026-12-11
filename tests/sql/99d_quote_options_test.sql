-- Test: báo giá hai phương án (spec 007) — số chung đuôi A/B, B phải đi kèm A cùng khách, một B mỗi A,
-- quyền insert cột mới cho authenticated; mẫu email v9 chỉ đổi bước 18, không thuật ngữ bán hàng.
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
  exception when check_violation or unique_violation then return;
  end;
  raise exception 'FAIL: %', msg;
end $$;

insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000009d1', 'qo@example.com');
insert into public.companies (id, name, domain, segment) values
  ('9d000000-0000-0000-0000-000000000001', 'Kênh Một', 'kenhmot.vn', 'mcn'),
  ('9d000000-0000-0000-0000-000000000002', 'Kênh Hai', 'kenhhai.vn', 'brand');
insert into public.deals (id, company_id, stage) values
  ('9d100000-0000-0000-0000-000000000001', '9d000000-0000-0000-0000-000000000001', 'meeting'),
  ('9d100000-0000-0000-0000-000000000002', '9d000000-0000-0000-0000-000000000002', 'meeting');

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000009d1","role":"authenticated"}', true);

-- Báo giá một phương án: như cũ.
insert into public.quotes (deal_id, items, valid_until)
values ('9d100000-0000-0000-0000-000000000001', '[{"name":"Gói nhỏ","qty":1,"unit_price":100}]', current_date + 14);
select pg_temp.ok((select number ~ '^BG-\d{4}-\d{4}$' and variant is null from public.quotes where total = 100), 'một phương án giữ số cũ');

-- Hai phương án.
insert into public.quotes (deal_id, items, valid_until, variant, reason, upgrade_note)
values ('9d100000-0000-0000-0000-000000000001',
        '[{"name":"Gói khuyên dùng","qty":1,"unit_price":2400}]', current_date + 14, 'recommended', 'Đủ cho 3 kênh', 'Cần thêm thì mua top-up.');
\o
select id as a_id from public.quotes where variant = 'recommended' \gset
\o /dev/null
insert into public.quotes (deal_id, items, valid_until, variant, pair_id, upgrade_note)
values ('9d100000-0000-0000-0000-000000000001', '[{"name":"Gói khởi đầu","qty":1,"unit_price":1200}]', current_date + 14,
        'starter', :'a_id', 'Cần thêm thì mua top-up.');
select pg_temp.ok((select number ~ '^BG-\d{4}-\d{4}-A$' from public.quotes where id = :'a_id'), 'A có đuôi -A');
select pg_temp.ok((
  select b.number = regexp_replace(a.number, '-A$', '-B') and b.total = 1200
  from public.quotes a join public.quotes b on b.pair_id = a.id where a.id = :'a_id'
), 'B cùng số với A, đuôi -B');

-- B không có A, A của khách khác, B thứ hai, A trỏ pair_id: đều bị chặn.
select pg_temp.rejects($q$insert into public.quotes (deal_id, items, valid_until, variant)
  values ('9d100000-0000-0000-0000-000000000001', '[{"name":"X","qty":1,"unit_price":1}]', current_date, 'starter')$q$, 'B thiếu A');
select pg_temp.rejects(format($q$insert into public.quotes (deal_id, items, valid_until, variant, pair_id)
  values ('9d100000-0000-0000-0000-000000000002', '[{"name":"X","qty":1,"unit_price":1}]', current_date, 'starter', %L)$q$, :'a_id'), 'B trỏ A của khách khác');
select pg_temp.rejects(format($q$insert into public.quotes (deal_id, items, valid_until, variant, pair_id)
  values ('9d100000-0000-0000-0000-000000000001', '[{"name":"X","qty":1,"unit_price":1}]', current_date, 'starter', %L)$q$, :'a_id'), 'chỉ một B mỗi A');
select pg_temp.rejects(format($q$insert into public.quotes (deal_id, items, valid_until, variant, pair_id)
  values ('9d100000-0000-0000-0000-000000000001', '[{"name":"X","qty":1,"unit_price":1}]', current_date, 'recommended', %L)$q$, :'a_id'), 'A không trỏ pair_id');
select pg_temp.rejects(format($q$insert into public.quotes (deal_id, items, valid_until, reason)
  values ('9d100000-0000-0000-0000-000000000001', '[{"name":"X","qty":1,"unit_price":1}]', current_date, %L)$q$, repeat('x', 201)), 'lý do tối đa 200 ký tự');

-- Khách chọn B: B đồng ý, A không chọn (chỉ đổi được trạng thái).
update public.quotes set status = 'accepted' where variant = 'starter' and pair_id = :'a_id';
update public.quotes set status = 'declined' where id = :'a_id';
select pg_temp.ok((select count(*) = 1 from public.quotes where status = 'accepted' and variant = 'starter'), 'chọn B');
reset role;

-- Xoá A thì xoá luôn B.
delete from public.quotes where id = :'a_id';
select pg_temp.ok((select count(*) = 0 from public.quotes where pair_id = :'a_id'), 'xoá A kéo theo B');

-- Mẫu email v9.
create temp table v9 as select public.default_message_templates_v9() as v;
select pg_temp.ok((select jsonb_array_length(v) = jsonb_array_length(public.default_message_templates_v8()) from v9), 'v9 đủ số mẫu như v8');
select pg_temp.ok((select bool_and((t->>'version')::int = 9) from v9, jsonb_array_elements(v9.v) t), 'mọi mẫu là v9');
select pg_temp.ok((
  select bool_and(a - 'version' = b - 'version')
  from (select t as a, ord from v9, jsonb_array_elements(v9.v) with ordinality x(t, ord)) x
  join (select t as b, ord from jsonb_array_elements(public.default_message_templates_v8()) with ordinality y(t, ord)) y using (ord)
  where (a->>'step')::int not in (1, 3, 4, 14, 15, 16, 18, 19)
), 'chỉ các bước 1, 3, 4, 14, 15, 16, 18, 19 thay đổi');
select pg_temp.ok((
  select bool_and(t->>'body' !~* '(đường link một|gửi em đường link|thử nghiệm nhỏ|rút gọn 15|minh hoạ|minh họa|thử nhạc)')
  from v9, jsonb_array_elements(v9.v) t
), 'không còn lời mời gửi video để ghép thử nhạc');
select pg_temp.ok((
  select bool_and(t->>'subject' !~ '[–—]' and t->>'body' !~ '[–—]') from v9, jsonb_array_elements(v9.v) t
), 'tiêu đề và nội dung gửi khách không có gạch ngang dài');
select pg_temp.ok((
  select bool_and(t->>'body' like '%P.S. Nếu {anh_chi} cho em biết loại nội dung {cong_ty}%nhạc gợi ý%')
  from v9, jsonb_array_elements(v9.v) t where (t->>'step')::int = 1
), 'bước 1: P.S. mời khách cho biết loại nội dung');
select pg_temp.ok((
  select count(*) = 5 and bool_and(t->>'body' like '%danh sách bài nhạc phù hợp%' and t->>'title' like 'Theo dõi 2: gợi ý nhạc theo nội dung%')
  from v9, jsonb_array_elements(v9.v) t where (t->>'step')::int = 3
), 'bước 3: gợi ý danh sách nhạc cho cả 5 nhóm khách');
select pg_temp.ok((
  select bool_and(t->>'subject' = 'Re: Đề xuất hợp tác giữa Epidemic Sound và {cong_ty}')
  from v9, jsonb_array_elements(v9.v) t where (t->>'step')::int in (16, 18)
), 'bước 16, 18 trả lời đúng tiêu đề bước 15');
select pg_temp.ok((
  select not (t->>'body' ~ '(^|[.!?] |\n)\{anh_chi\}') and t->>'body' like 'Kính gửi {xung_ho},%'
  from v9, jsonb_array_elements(v9.v) t where (t->>'step')::int = 14
), 'bước 14: không mở câu bằng {anh_chi}');

-- Lịch v7.
select pg_temp.ok((
  select bool_and(coalesce(e->>'title', '') || coalesce(e->>'hint', '') !~* '(thử nhạc miễn phí|minh hoạ|gửi link video|1–2)')
  from jsonb_array_elements(public.default_cadence_v7()) e
), 'lịch v7 không còn bước thử nhạc');
select pg_temp.ok((
  select jsonb_array_length(public.default_cadence_v7()) = jsonb_array_length(public.default_cadence_v6())
), 'lịch v7 đủ số bước như v6');
select pg_temp.ok((
  select t->>'body' like '%top-up%' and t->>'body' like '%khuyên dùng%' and t->>'body' like 'Kính gửi {xung_ho},%'
     and t->>'body' like '%Trân trọng,%{chu_ky}' and t->>'body' !~* '(jolt|spiced|giảm rủi ro)'
     and not (t->>'body' ~ '(^|[.!?] |\n)\{anh_chi\}')
  from v9, jsonb_array_elements(v9.v) t where (t->>'step')::int = 18
), 'bước 18: một khuyến nghị, top-up, không thuật ngữ bán hàng');

-- Tự nâng cấp khi bộ đang dùng còn nguyên v8; giữ nguyên nếu đã sửa.
update public.settings set value = public.default_message_templates_v8() where key = 'message_templates';
select pg_temp.ok(public.upgrade_templates_v9(), 'nâng cấp khi còn nguyên v8');
select pg_temp.ok((select value = public.default_message_templates_v9() from public.settings where key = 'message_templates'), 'đang dùng v9');
select pg_temp.ok((select value = public.default_message_templates_v8() from public.settings where key = 'message_templates_backup_v8'), 'sao lưu v8');
update public.settings set value = jsonb_set(public.default_message_templates_v8(), '{0,body}', '"Kính gửi {xung_ho}, nội dung tự viết"')
 where key = 'message_templates';
select pg_temp.ok(not public.upgrade_templates_v9(), 'không thay khi đã sửa');

-- Tự nâng lịch v6 → v7 (chưa sửa), đổi tên việc đang hẹn của deal còn mở; giữ nguyên nếu đã sửa.
insert into public.companies (id, name) values ('00000000-0000-0000-0000-00000000f9c1', 'Cty lịch v7');
insert into public.deals (id, company_id, stage, next_action, next_action_at) values
  ('00000000-0000-0000-0000-00000000d9c1', '00000000-0000-0000-0000-00000000f9c1', 'outreach',
   'Email theo dõi 2: thử nhạc miễn phí trên video của khách', current_date);
update public.settings set value = public.default_cadence_v6() where key = 'cadence';
select pg_temp.ok(public.upgrade_cadence_v7(), 'nâng lịch khi còn nguyên v6');
select pg_temp.ok((select value = public.default_cadence_v7() from public.settings where key = 'cadence'), 'đang dùng lịch v7');
select pg_temp.ok((select value = public.default_cadence_v6() from public.settings where key = 'cadence_backup_v6'), 'sao lưu lịch v6');
select pg_temp.ok((select next_action = 'Email theo dõi 2: gợi ý nhạc theo nội dung' from public.deals where id = '00000000-0000-0000-0000-00000000d9c1'),
  'việc đang hẹn đổi theo tên bước mới');
select pg_temp.ok(not public.upgrade_cadence_v7(), 'không thay khi lịch không còn nguyên v6');
select pg_temp.ok(not has_function_privilege('authenticated', 'public.upgrade_cadence_v7()', 'execute')
  and not has_function_privilege('authenticated', 'public.rename_next_actions_v7()', 'execute'), 'người dùng không gọi hàm nâng cấp');

rollback;
\o
\echo tests/sql/99d_quote_options_test.sql: OK
