-- Spec 007: báo giá hai phương án (A khuyên dùng, B khởi đầu) và ghi chú mở rộng (mua thêm top-up giữa kỳ).
--   Hai phương án là hai dòng quotes chung một số: BG-2026-0012-A và BG-2026-0012-B.
--   Thêm A trước, rồi B với pair_id = id của A (số của B lấy theo A). Báo giá một phương án giữ nguyên như cũ.
--   reason: một dòng "vì sao khuyên dùng"; upgrade_note: bản sao ghi chú trong Cài đặt lúc tạo (PDF đã gửi không đổi theo).

alter table public.quotes
  add column variant      text check (variant in ('recommended', 'starter')),
  add column pair_id      uuid references public.quotes(id) on delete cascade,
  add column reason       text check (length(reason) <= 200),
  add column upgrade_note text check (length(upgrade_note) <= 1000);
alter table public.quotes add constraint quotes_pair_check check (
  (variant is distinct from 'starter' and pair_id is null) or (variant = 'starter' and pair_id is not null));
create unique index quotes_one_starter_idx on public.quotes (pair_id) where variant = 'starter';

create or replace function public.quotes_number_variant() returns trigger
language plpgsql set search_path = '' as $$
declare
  v_base text;
begin
  if new.variant = 'recommended' then
    new.number := new.number || '-A';
  elsif new.variant = 'starter' then
    select q.number into v_base from public.quotes q
     where q.id = new.pair_id and q.deal_id = new.deal_id and q.variant = 'recommended';
    if v_base is null then
      raise exception 'Phương án B phải đi kèm phương án A của cùng khách' using errcode = 'check_violation';
    end if;
    new.number := regexp_replace(v_base, '-A$', '-B');
  end if;
  return new;
end $$;
create trigger trg_quotes_number_variant before insert on public.quotes
for each row execute function public.quotes_number_variant();

grant insert (variant, pair_id, reason, upgrade_note) on public.quotes to authenticated;

-- ---------------------------------------------------------------------------
-- Mẫu email v9 (từ v8):
--   • Bước 18 "Trả lời băn khoăn": nhắc lại một khuyến nghị, cách bắt đầu gọn (mua thêm top-up giữa kỳ, không ký lại),
--     kết thúc bằng một bước nhỏ. Không dùng thuật ngữ bán hàng với khách.
--   • Bỏ lời mời khách gửi video để ghép thử nhạc (bước 1 P.S., bước 3, bước 14): chỉ gửi danh sách bài nhạc gợi ý
--     (link epidemicsound.com), không gửi lại video của khách đã có nhạc vì không kiểm soát được nơi khách đăng.
--   • Bỏ gạch ngang dài trong tiêu đề và nội dung gửi khách.
-- ---------------------------------------------------------------------------
create or replace function public.default_message_templates_v9() returns jsonb
language sql immutable set search_path = '' as $fn$
  with o(step, segment, patch) as (values
    (3, 'broadcaster', $j${"title": "Theo dõi 2: gợi ý nhạc theo nội dung — đài truyền hình", "body": "Kính gửi {xung_ho},\n\nĐể {anh_chi} dễ hình dung chất lượng âm nhạc, em xin gửi một gợi ý nhỏ: {anh_chi} cho em biết thể loại nội dung {cong_ty} đang làm nhiều nhất (ví dụ bản tin, gameshow, phim truyền hình), em sẽ chọn sẵn một danh sách bài nhạc phù hợp trên Epidemic Sound để {anh_chi} nghe thử ngay trên trình duyệt.\n\nChỉ cần trả lời email này với vài từ khoá là được ạ.\n\nTrân trọng,\n{chu_ky}"}$j$::jsonb),
    (3, 'mcn', $j${"title": "Theo dõi 2: gợi ý nhạc theo nội dung — MCN", "body": "Kính gửi {xung_ho},\n\nĐể {anh_chi} dễ hình dung chất lượng âm nhạc, em xin gửi một gợi ý nhỏ: {anh_chi} cho em biết thể loại nội dung {cong_ty} đang làm nhiều nhất (ví dụ vlog, review, gaming), em sẽ chọn sẵn một danh sách bài nhạc phù hợp trên Epidemic Sound để {anh_chi} nghe thử ngay trên trình duyệt.\n\nChỉ cần trả lời email này với vài từ khoá là được ạ.\n\nTrân trọng,\n{chu_ky}"}$j$::jsonb),
    (3, 'agency', $j${"title": "Theo dõi 2: gợi ý nhạc theo nội dung — production house / agency", "body": "Kính gửi {xung_ho},\n\nĐể {anh_chi} dễ hình dung chất lượng âm nhạc, em xin gửi một gợi ý nhỏ: {anh_chi} cho em biết thể loại nội dung {cong_ty} đang làm nhiều nhất (ví dụ TVC, video mạng xã hội, sự kiện), em sẽ chọn sẵn một danh sách bài nhạc phù hợp trên Epidemic Sound để {anh_chi} nghe thử ngay trên trình duyệt.\n\nChỉ cần trả lời email này với vài từ khoá là được ạ.\n\nTrân trọng,\n{chu_ky}"}$j$::jsonb),
    (3, 'film', $j${"title": "Theo dõi 2: gợi ý nhạc theo nội dung — hãng phim / hậu kỳ", "body": "Kính gửi {xung_ho},\n\nĐể {anh_chi} dễ hình dung chất lượng âm nhạc, em xin gửi một gợi ý nhỏ: {anh_chi} cho em biết thể loại nội dung {cong_ty} đang làm nhiều nhất (ví dụ trailer, phim tài liệu, phim ngắn), em sẽ chọn sẵn một danh sách bài nhạc phù hợp trên Epidemic Sound để {anh_chi} nghe thử ngay trên trình duyệt.\n\nChỉ cần trả lời email này với vài từ khoá là được ạ.\n\nTrân trọng,\n{chu_ky}"}$j$::jsonb),
    (3, 'brand', $j${"title": "Theo dõi 2: gợi ý nhạc theo nội dung — nhãn hàng", "body": "Kính gửi {xung_ho},\n\nĐể {anh_chi} dễ hình dung chất lượng âm nhạc, em xin gửi một gợi ý nhỏ: {anh_chi} cho em biết thể loại nội dung {cong_ty} đang làm nhiều nhất (ví dụ video quảng cáo, livestream, video sản phẩm), em sẽ chọn sẵn một danh sách bài nhạc phù hợp trên Epidemic Sound để {anh_chi} nghe thử ngay trên trình duyệt.\n\nChỉ cần trả lời email này với vài từ khoá là được ạ.\n\nTrân trọng,\n{chu_ky}"}$j$::jsonb),
    (14, 'all', $j${"title": "Gửi danh sách nhạc gợi ý", "subject": "Nhạc gợi ý cho {cong_ty}", "body": "Kính gửi {xung_ho},\n\nNhư đã trao đổi, em xin gửi {anh_chi} một số bài nhạc gợi ý cho nội dung của {cong_ty}, nghe thử được ngay trên epidemicsound.com:\n• [link 1]\n• [link 2]\n• [link 3]\n• Video hướng dẫn ngắn cách tìm nhạc, tải bản tách lớp (stems) và chỉnh độ dài bằng công cụ Adapt: [link]\n\nNếu {anh_chi} thấy phù hợp, em sẽ gửi báo giá dựa trên số người sử dụng và các nền tảng {anh_chi} đã chia sẻ.\n\nTrân trọng,\n{chu_ky}"}$j$::jsonb),
    (18, 'all', $j${"title": "Trả lời băn khoăn", "body": "Kính gửi {xung_ho},\n\nEm cảm ơn {anh_chi} đã chia sẻ băn khoăn về [giá / điều khoản / kỹ thuật]. Trước một khoản chi mới, việc cân nhắc kỹ là hoàn toàn bình thường. Em xin trả lời ngắn gọn:\n\n[Dán câu trả lời phù hợp từ Kho nội dung → Xử lý từ chối]\n\nVới nhu cầu của {cong_ty}, em vẫn khuyên dùng [phương án A trong báo giá] vì [lý do chính]. Nếu {anh_chi} muốn bắt đầu gọn hơn, {cong_ty} có thể chọn [phương án B]. Khi cần thêm người dùng hoặc kênh giữa kỳ, chỉ cần mua thêm (top-up), không phải ký lại hợp đồng.\n\nChỉ cần {anh_chi} trả lời \"OK\", em sẽ gửi hợp đồng theo phương án khuyên dùng.\n\nTrân trọng,\n{chu_ky}"}$j$::jsonb)
  ), v as (
    select e.ord, e.t || coalesce(o.patch, '{}'::jsonb) as t
    from jsonb_array_elements(public.default_message_templates_v8()) with ordinality as e(t, ord)
    left join o on o.step = (e.t->>'step')::int and o.segment = e.t->>'segment'
  )
  select jsonb_agg(
           t || jsonb_build_object(
             'subject', replace(t->>'subject', 'Epidemic Sound – {cong_ty}', 'giữa Epidemic Sound và {cong_ty}'),
             'body', replace(
                       regexp_replace(t->>'body', 'P\.S\. Nếu \{anh_chi\} gửi em đường link[^\n]*', $ps$P.S. Nếu {anh_chi} cho em biết loại nội dung {cong_ty} làm nhiều nhất, em sẽ gửi danh sách bài nhạc gợi ý để {anh_chi} nghe thử trên epidemicsound.com.$ps$),
                       'cấp phép trực tiếp – Direct Licensing', 'cấp phép trực tiếp, Direct Licensing'),
             'version', 9)
           order by ord)
  from v
$fn$;
revoke execute on function public.default_message_templates_v9() from public, anon;
grant execute on function public.default_message_templates_v9() to authenticated;

-- Lịch v7 (từ v6): tên và gợi ý bước 1, 3, 14 theo mẫu v9 (gửi danh sách nhạc gợi ý, không ghép nhạc vào video của khách).
create or replace function public.default_cadence_v7() returns jsonb
language sql immutable set search_path = '' as $fn$
  select jsonb_agg(
           case (e->>'step')::int
             when 1 then e || '{"hint": "Câu riêng về khách + vấn đề nhóm khách + 4 ý về Epidemic Sound + playlist. Hỏi một câu. P.S. mời khách cho biết loại nội dung để gửi nhạc gợi ý."}'::jsonb
             when 3 then e || '{"title": "Email theo dõi 2: gợi ý nhạc theo nội dung", "hint": "Khách cho biết loại nội dung → gửi danh sách bài nhạc gợi ý (link epidemicsound.com). Không ghép nhạc vào video của khách."}'::jsonb
             when 14 then e || '{"title": "Gửi danh sách nhạc gợi ý", "hint": "3 bài nhạc gợi ý (link) + video hướng dẫn ngắn. Không gửi lại video của khách đã ghép nhạc."}'::jsonb
             else e
           end order by ord)
  from jsonb_array_elements(public.default_cadence_v6()) with ordinality as x(e, ord)
$fn$;
revoke execute on function public.default_cadence_v7() from public, anon;
grant execute on function public.default_cadence_v7() to authenticated;

-- Đổi tên việc đang hẹn của deal còn mở theo tên bước mới.
create or replace function public.rename_next_actions_v7() returns void
language sql volatile security definer set search_path = '' as $fn$
  update public.deals d set next_action = m.new_title
  from (values
    ('Email theo dõi 1: rủi ro bản quyền', 'Email theo dõi 1: nếu video bị claim thì sao'),
    ('Email theo dõi 4: đơn vị cùng ngành dùng thế nào', 'Email theo dõi 4: chi phí tính thế nào'),
    ('Email theo dõi 2: thử nhạc miễn phí trên video của khách', 'Email theo dõi 2: gợi ý nhạc theo nội dung'),
    ('Gửi minh hoạ nhạc trên nội dung của khách', 'Gửi danh sách nhạc gợi ý')
  ) as m(old_title, new_title)
  where d.next_action = m.old_title and d.stage not in ('won', 'lost');
$fn$;
revoke execute on function public.rename_next_actions_v7() from public, anon, authenticated;

-- Nút “Dùng bộ mới” ở Kho nội dung: sao lưu bản đang dùng, thay bằng lịch v7 + mẫu v9.
create or replace function public.apply_sales_defaults() returns void
language plpgsql security definer set search_path = '' as $fn$
begin
  if not public.is_admin() then
    raise exception 'Chỉ admin được thay lịch và nội dung soạn sẵn' using errcode = '42501';
  end if;
  insert into public.settings (key, value)
  select 'message_templates_backup_v8', value from public.settings
   where key = 'message_templates' and value is distinct from public.default_message_templates_v9()
  on conflict (key) do update set value = excluded.value, updated_at = now();
  insert into public.settings (key, value)
  select 'cadence_backup_v6', value from public.settings
   where key = 'cadence' and value is distinct from public.default_cadence_v7()
  on conflict (key) do update set value = excluded.value, updated_at = now();
  update public.settings set value = public.default_cadence_v7(), updated_at = now() where key = 'cadence';
  update public.settings set value = public.default_message_templates_v9(), updated_at = now() where key = 'message_templates';
  perform public.rename_next_actions_v7();
end $fn$;
revoke execute on function public.apply_sales_defaults() from public, anon;
grant execute on function public.apply_sales_defaults() to authenticated;

-- Bộ đang dùng đúng nguyên bản v8 (chưa sửa) → thay bằng v9, có sao lưu. Trả về true nếu đã thay.
create or replace function public.upgrade_templates_v9() returns boolean
language plpgsql volatile security definer set search_path = '' as $fn$
begin
  if not exists (select 1 from public.settings where key = 'message_templates' and value = public.default_message_templates_v8()) then
    return false;
  end if;
  insert into public.settings (key, value)
  select 'message_templates_backup_v8', value from public.settings where key = 'message_templates'
  on conflict (key) do update set value = excluded.value, updated_at = now();
  update public.settings set value = public.default_message_templates_v9(), updated_at = now() where key = 'message_templates';
  return true;
end $fn$;
revoke execute on function public.upgrade_templates_v9() from public, anon, authenticated;

-- Lịch đang dùng đúng nguyên bản v6 → thay bằng v7, có sao lưu, đổi tên việc đang hẹn. Trả về true nếu đã thay.
create or replace function public.upgrade_cadence_v7() returns boolean
language plpgsql volatile security definer set search_path = '' as $fn$
begin
  if not exists (select 1 from public.settings where key = 'cadence' and value = public.default_cadence_v6()) then
    return false;
  end if;
  insert into public.settings (key, value)
  select 'cadence_backup_v6', value from public.settings where key = 'cadence'
  on conflict (key) do update set value = excluded.value, updated_at = now();
  update public.settings set value = public.default_cadence_v7(), updated_at = now() where key = 'cadence';
  perform public.rename_next_actions_v7();
  return true;
end $fn$;
revoke execute on function public.upgrade_cadence_v7() from public, anon, authenticated;

select public.upgrade_templates_v9();
select public.upgrade_cadence_v7();
