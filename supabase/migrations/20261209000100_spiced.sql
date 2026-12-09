-- Spec 006: ghi chú SPICED sau buổi trao đổi (chỉ dùng nội bộ, không gửi khách).
--   deals.spiced = {situation, pain, impact, critical_event, critical_date (YYYY-MM-DD), decision}
--   mỗi ô tối đa 500 ký tự; ô trống có thể thiếu hoặc là chuỗi rỗng.

create or replace function public.spiced_ok(s jsonb) returns boolean
language plpgsql immutable set search_path = '' as $$
declare
  k text;
  v jsonb;
begin
  if s is null or jsonb_typeof(s) <> 'object' then return false; end if;
  for k, v in select * from jsonb_each(s) loop
    if k not in ('situation', 'pain', 'impact', 'critical_event', 'critical_date', 'decision')
       or jsonb_typeof(v) not in ('string', 'null')
       or length(coalesce(v #>> '{}', '')) > 500 then
      return false;
    end if;
  end loop;
  if coalesce(s->>'critical_date', '') <> '' then
    if (s->>'critical_date') !~ '^\d{4}-\d{2}-\d{2}$' then return false; end if;
    begin
      perform (s->>'critical_date')::date;
    exception when others then
      return false;
    end;
  end if;
  return true;
end $$;

alter table public.deals add column spiced jsonb not null default '{}'::jsonb
  constraint deals_spiced_check check (public.spiced_ok(spiced));
grant update (spiced) on public.deals to authenticated;

-- deal_board dùng d.* (được mở rộng lúc tạo view) nên phải tạo lại để có cột mới.
drop view public.deal_board;
create view public.deal_board with (security_invoker = true) as
  select d.*,
         c.name as company_name, c.domain, c.website_url, c.segment, c.city, c.score,
         public.is_domain_dnc(c.domain) as is_dnc,
         coalesce(a.touches, 0) as touches,
         a.last_touch_at,
         coalesce(a.outreach_emails, 0) as outreach_emails
  from public.deals d
  join public.companies c on c.id = d.company_id
  left join lateral (
    select count(*)::int as touches, max(x.happened_at) as last_touch_at,
           (count(*) filter (where x.channel = 'email' and (x.step is null or x.step < 13)))::int as outreach_emails
    from public.activities x where x.deal_id = d.id
  ) a on true;
revoke all on public.deal_board from anon, authenticated;
grant select on public.deal_board to authenticated;
