// Trang chuẩn bị gọi (spec 006): tóm tắt 1 trang A4 từ dữ liệu app đã có, chỉ đọc, dùng nội bộ.
// Mục nào chưa có thì ghi "chưa có" kèm câu hỏi gợi ý, không tự đặt nội dung.
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import { supabase } from "../lib/supabase";
import { useSettings } from "../lib/settings";
import { getContactRoles, rankContacts } from "../lib/contacts";
import { SEGMENT_LABEL } from "../lib/format";
import {
  CHANNEL_LABEL,
  LOST_REASON_LABEL,
  OUTCOME_LABEL,
  SPICED_FIELDS,
  STAGE_LABEL,
  closeLeadDays,
  fmtDay,
  fmtUsd,
  getCriteria,
  loadPersonalFacts,
  spicedMissing,
  type Activity,
  type DealRow,
  type YtFacts,
} from "../lib/pipeline";
import { Notice, Spinner } from "../components/ui";

interface PrepContact {
  id: string;
  full_name: string | null;
  job_title: string | null;
  email: string | null;
  email_label: string | null;
}

const ANSWER_TEXT = { yes: "Có", no: "Không", unknown: "Chưa rõ" } as const;

export function CallPrepPage() {
  const { id } = useParams();
  const { settings } = useSettings();
  const criteria = useMemo(() => getCriteria(settings), [settings]);
  const roles = useMemo(() => getContactRoles(settings), [settings]);
  const [deal, setDeal] = useState<DealRow | null>(null);
  const [contacts, setContacts] = useState<PrepContact[]>([]);
  const [acts, setActs] = useState<Activity[]>([]);
  const [yt, setYt] = useState<YtFacts | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const d = await supabase.from("deal_board").select("*").eq("id", id ?? "").maybeSingle();
      if (d.error || !d.data) return setError(d.error?.message ?? "Không tìm thấy khách.");
      const row = d.data as DealRow;
      const [c, a, facts] = await Promise.all([
        supabase.from("contacts").select("id,full_name,job_title,email,email_label").eq("company_id", row.company_id).order("created_at"),
        supabase.from("activities").select("*").eq("deal_id", row.id).order("happened_at", { ascending: false }).limit(20),
        loadPersonalFacts(row.company_id),
      ]);
      setContacts((c.data ?? []) as PrepContact[]);
      setActs((a.data ?? []) as Activity[]);
      setYt(facts);
      setDeal(row);
    })();
  }, [id]);

  useEffect(() => {
    if (deal) document.title = `Chuẩn bị gọi ${deal.company_name}`;
  }, [deal]);

  if (error) return <main className="content"><Notice kind="error">{error}</Notice></main>;
  if (!deal) return <main className="content"><Spinner /></main>;

  const lastReply = acts.find((x) => ["replied", "positive", "negative"].includes(x.outcome)) ?? null;
  const ranked = rankContacts(contacts, deal.segment, roles).shown;
  const talkingTo = (lastReply?.contact_id && ranked.find((x) => x.id === lastReply.contact_id)) || ranked[0] || null;
  const others = ranked.filter((x) => x !== talkingTo).slice(0, 2);
  const dm = deal.qualification?.decision_maker;
  const answered = criteria.filter((c) => deal.qualification?.[c.key] === "yes" || deal.qualification?.[c.key] === "no");
  const unclear = criteria.filter((c) => !answered.includes(c));
  const missing = spicedMissing(deal.spiced);
  const sp = deal.spiced ?? {};
  const risks = [
    deal.competitor || deal.contract_end
      ? `Nhà cung cấp hiện tại: ${deal.competitor ?? "chưa rõ tên"}${deal.contract_end ? `, hết hợp đồng ${fmtDay(deal.contract_end)}` : ""}`
      : null,
    deal.lost_reason_code ? `Lần trước từ chối: ${LOST_REASON_LABEL[deal.lost_reason_code]}${deal.lost_reason ? ` (${deal.lost_reason})` : ""}` : null,
  ].filter((x): x is string => !!x);

  return (
    <div className="print-page">
      <div className="print-toolbar no-print">
        <button type="button" className="btn-primary" onClick={() => window.print()}>
          In / Lưu PDF
        </button>
        <span className="small muted">Tài liệu nội bộ, không gửi khách.</span>
      </div>
      <article className="quote-doc prep-doc">
        <header className="prep-head">
          <div>
            <h1>{deal.company_name}</h1>
            <div className="muted">
              {[deal.segment ? SEGMENT_LABEL[deal.segment] : "Chưa phân nhóm", deal.city, deal.domain].filter(Boolean).join(" · ")}
            </div>
          </div>
          <div className="prep-meta">
            <div>{STAGE_LABEL[deal.stage]}</div>
            {deal.est_arr_usd ? <div>ARR dự kiến {fmtUsd(deal.est_arr_usd)}</div> : null}
            {deal.expected_close && <div>Dự kiến ký {fmtDay(deal.expected_close)}</div>}
          </div>
        </header>

        <div className="prep-grid">
          <section>
            <h2>Người trao đổi</h2>
            {talkingTo ? (
              <p>
                <strong>{talkingTo.full_name ?? talkingTo.email}</strong>
                {talkingTo.job_title && <> · {talkingTo.job_title}</>}
                {talkingTo.email && <span className="muted"> · {talkingTo.email}</span>}
              </p>
            ) : (
              <p className="muted">Chưa có.</p>
            )}
            <p>
              Người quyết định:{" "}
              {dm === "yes" ? "chính người này" : dm === "no" ? "người khác" : <span className="muted">chưa rõ. Hỏi: “Ngoài anh/chị, ai sẽ cùng duyệt?”</span>}
            </p>
            {others.length > 0 && (
              <p className="muted">
                Liên hệ khác: {others.map((x) => [x.full_name, x.job_title].filter(Boolean).join(", ") || x.email).join("; ")}
              </p>
            )}
          </section>

          <section>
            <h2>Kênh và nội dung</h2>
            {yt?.channel || yt?.subscribers || yt?.videos90d ? (
              <ul className="prep-list">
                {yt.channel && <li>Kênh YouTube: {yt.channel}</li>}
                {yt.subscribers ? <li>{yt.subscribers.toLocaleString("vi-VN")} người đăng ký</li> : null}
                {yt.videos90d ? <li>{yt.videos90d} video trong 90 ngày gần nhất</li> : null}
              </ul>
            ) : (
              <p className="muted">Chưa có dữ liệu kênh. Hỏi: “Mỗi tháng đội mình làm khoảng bao nhiêu video, đăng ở đâu?”</p>
            )}
            {yt?.site && (
              <p className="muted">
                Website: {yt.site === "tvc" ? "có mục dự án TVC" : yt.site === "showreel" ? "có showreel" : "đang tuyển người làm video"}.
              </p>
            )}
          </section>
        </div>

        <section>
          <h2>Đã trao đổi</h2>
          {lastReply?.note ? (
            <p>
              Khách trả lời gần nhất ({fmtDay(lastReply.happened_at.slice(0, 10))}): <em>{lastReply.note}</em>
            </p>
          ) : (
            <p className="muted">Chưa ghi nội dung khách trả lời.</p>
          )}
          {acts.length > 0 ? (
            <ul className="prep-list">
              {acts.slice(0, 5).map((x) => (
                <li key={x.id}>
                  {fmtDay(x.happened_at.slice(0, 10))} · {CHANNEL_LABEL[x.channel]} · {OUTCOME_LABEL[x.outcome]}
                  {x.note ? `: ${x.note.length > 140 ? `${x.note.slice(0, 140)}…` : x.note}` : ""}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Chưa có điểm chạm.</p>
          )}
        </section>

        <div className="prep-grid">
          <section>
            <h2>Đánh giá</h2>
            {answered.length > 0 ? (
              <ul className="prep-list">
                {answered.map((c) => (
                  <li key={c.key}>
                    {c.label} <strong>{ANSWER_TEXT[deal.qualification[c.key]]}</strong>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">Chưa đánh giá tiêu chí nào.</p>
            )}
            {unclear.length > 0 && (
              <>
                <p className="prep-sub">Hỏi thêm:</p>
                <ul className="prep-list">
                  {unclear.map((c) => (
                    <li key={c.key}>{c.label}</li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section>
            <h2>Rủi ro đã biết</h2>
            {risks.length > 0 ? (
              <ul className="prep-list">
                {risks.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">Chưa có. Hỏi: “Hiện bên mình đang lấy nhạc từ đâu, hợp đồng đến khi nào?”</p>
            )}
          </section>
        </div>

        <section>
          <h2>SPICED</h2>
          <dl className="prep-spiced">
            {SPICED_FIELDS.map((f) => {
              const text = sp[f.key]?.trim();
              const date = f.key === "critical_event" && sp.critical_date ? fmtDay(sp.critical_date) : "";
              const gap = missing.includes(f);
              return (
                <div key={f.key}>
                  <dt>
                    {f.letter} · {f.label}
                  </dt>
                  <dd>
                    {gap ? (
                      <span className="muted">Chưa có. Hỏi: “{f.ask}”</span>
                    ) : (
                      <>
                        {text}
                        {date && `${text ? " · " : ""}${date}`}
                        {date && f.key === "critical_event" && (
                          <span className="muted"> (chốt trước mốc {closeLeadDays(deal.segment)} ngày)</span>
                        )}
                      </>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      </article>
    </div>
  );
}
