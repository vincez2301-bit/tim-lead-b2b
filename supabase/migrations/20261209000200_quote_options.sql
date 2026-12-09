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
-- Mẫu email v9: như v8, riêng bước 18 "Trả lời băn khoăn" nhắc lại một khuyến nghị, nêu cách bắt đầu gọn
-- (mua thêm top-up giữa kỳ, không ký lại) và kết thúc bằng một bước nhỏ. Không dùng thuật ngữ bán hàng với khách.
-- ---------------------------------------------------------------------------
create or replace function public.default_message_templates_v9() returns jsonb
language sql immutable set search_path = '' as $fn$
  select jsonb_agg(
           case when (t->>'step')::int = 18 then $json${
  "step": 18,
  "channel": "email",
  "segment": "all",
  "title": "Trả lời băn khoăn",
  "subject": "Re: Đề xuất hợp tác Epidemic Sound – {cong_ty}",
  "body": "Kính gửi {xung_ho},\n\nEm cảm ơn {anh_chi} đã chia sẻ băn khoăn về [giá / điều khoản / kỹ thuật]. Trước một khoản chi mới, việc cân nhắc kỹ là hoàn toàn bình thường. Em xin trả lời ngắn gọn:\n\n[Dán câu trả lời phù hợp từ Kho nội dung → Xử lý từ chối]\n\nVới nhu cầu của {cong_ty}, em vẫn khuyên dùng [phương án A trong báo giá] vì [lý do chính]. Nếu {anh_chi} muốn bắt đầu gọn hơn, {cong_ty} có thể chọn [phương án B]; khi cần thêm người dùng hoặc kênh giữa kỳ, chỉ cần mua thêm (top-up), không phải ký lại hợp đồng.\n\nChỉ cần {anh_chi} trả lời \"OK\", em sẽ gửi hợp đồng theo phương án khuyên dùng ngay trong ngày.\n\nTrân trọng,\n{chu_ky}",
  "version": 9
}$json$::jsonb
           else t || '{"version": 9}'::jsonb end
           order by e.ord)
  from jsonb_array_elements(public.default_message_templates_v8()) with ordinality as e(t, ord)
$fn$;
revoke execute on function public.default_message_templates_v9() from public, anon;
grant execute on function public.default_message_templates_v9() to authenticated;

-- Nút “Dùng bộ mới” ở Kho nội dung: sao lưu bản đang dùng, thay bằng lịch v6 + mẫu v9.
create or replace function public.apply_sales_defaults() returns void
language plpgsql security definer set search_path = '' as $fn$
begin
  if not public.is_admin() then
    raise exception 'Chỉ admin được thay lịch và nội dung soạn sẵn' using errcode = '42501';
  end if;
  insert into public.settings (key, value)
  select 'message_templates_backup_v8', value from public.settings
   where key = 'message_templates' and coalesce(value->0->>'version', '') <> '9'
  on conflict (key) do update set value = excluded.value, updated_at = now();
  insert into public.settings (key, value)
  select 'cadence_backup_v5', value from public.settings
   where key = 'cadence' and value is distinct from public.default_cadence_v6()
  on conflict (key) do update set value = excluded.value, updated_at = now();
  update public.settings set value = public.default_cadence_v6(), updated_at = now() where key = 'cadence';
  update public.settings set value = public.default_message_templates_v9(), updated_at = now() where key = 'message_templates';
  update public.deals d set next_action = m.new_title
  from (values
    ('Email theo dõi 1: rủi ro bản quyền', 'Email theo dõi 1: nếu video bị claim thì sao'),
    ('Email theo dõi 4: đơn vị cùng ngành dùng thế nào', 'Email theo dõi 4: chi phí tính thế nào')
  ) as m(old_title, new_title)
  where d.next_action = m.old_title and d.stage not in ('won', 'lost');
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

select public.upgrade_templates_v9();
