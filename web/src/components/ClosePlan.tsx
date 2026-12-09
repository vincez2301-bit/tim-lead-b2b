// Khung “Tiến độ chốt” cho khách đã trả lời: bước 13–19, báo giá nhanh, khách đồng ý, đã ký.
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Copy, FileText, Plus, Trash2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useSettings } from "../lib/settings";
import { errMsg } from "../lib/format";
import { canEmail } from "../lib/contacts";
import {
  QUOTE_STEP,
  SIGN_STEP,
  STAGE_LABEL,
  addDays,
  addressFor,
  closeStep,
  fmtDay,
  fmtUsd,
  parseAmount,
  signature,
  todayIso,
  type Activity,
  type CadenceStep,
  type Channel,
  type Deal,
  type DealRow,
  type Outcome,
  type Sender,
  type Spiced,
} from "../lib/pipeline";
import {
  QUOTE_STATUS_LABEL,
  baseNumber,
  chosenQuote,
  groupQuotes,
  groupStatus,
  variantLetter,
  type QuoteGroup,
  expiryText,
  fmtMoney,
  getPriceBook,
  loadQuotes,
  quoteEmail,
  quoteTotals,
  toAnnualUsd,
  type Currency,
  type PriceBook,
  type Quote,
  type QuoteLine,
} from "../lib/quotes";
import { Badge, Notice } from "./ui";

interface ContactLite {
  id: string;
  full_name: string | null;
  job_title?: string | null;
  email: string | null;
  email_label?: string | null;
}

export type LogFn = (a: {
  channel: Channel;
  outcome: Outcome;
  note: string;
  contactId: string | null;
  step?: number | null;
  patch?: Partial<Deal>;
  msg?: string;
}) => Promise<void>;

type Mode = "" | "quote" | "send" | "agree" | "won";

export function ClosePlan({
  deal,
  acts,
  cadence,
  contacts,
  sender,
  busy,
  log,
  setError,
}: {
  deal: DealRow;
  acts: Activity[];
  cadence: CadenceStep[];
  contacts: ContactLite[];
  sender: Sender;
  busy: boolean;
  log: LogFn;
  setError: (s: string | null) => void;
}) {
  const { settings } = useSettings();
  const book = useMemo(() => getPriceBook(settings), [settings]);
  const [quotes, setQuotes] = useState<Quote[] | null>(null);
  const [mode, setMode] = useState<Mode>("");
  const [sending, setSending] = useState<QuoteGroup | null>(null);

  const done = useMemo(() => new Set(acts.map((a) => a.step).filter((n): n is number => n !== null)), [acts]);
  const steps = cadence.filter((c) => c.step >= 13 && c.step <= SIGN_STEP);
  const current = closeStep(cadence, deal.stage, done);

  const reloadQuotes = useCallback(async () => {
    try {
      const q = await loadQuotes(deal.id);
      setQuotes(q);
      return q;
    } catch (e) {
      setError(errMsg(e));
      return [];
    }
  }, [deal.id, setError]);
  useEffect(() => {
    void reloadQuotes().then((q) => {
      // Tới bước gửi báo giá mà chưa có báo giá: mở sẵn form.
      if (!q.length && current?.step === QUOTE_STEP) setMode("quote");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadQuotes]);

  const groups = useMemo(() => groupQuotes(quotes ?? []), [quotes]);
  const latest = groups.find((g) => groupStatus(g) !== "declined") ?? null;
  const latestStatus = latest ? groupStatus(latest) : null;
  const exp = latest && latestStatus === "sent" ? expiryText(latest.main.valid_until) : null;
  /** Báo giá hai phương án đang chờ khách chọn. */
  const openPair = latest?.alt && latestStatus === "sent" ? latest : null;
  const daysInStage = Math.max(0, Math.floor((Date.now() - new Date(deal.stage_changed_at).getTime()) / 86_400_000));

  /** Khách đồng ý: báo giá một phương án → đồng ý; hai phương án → phương án được chọn đồng ý, phương án kia "không chọn". */
  async function acceptLatest(pick: "A" | "B") {
    if (!latest || latestStatus !== "sent") return;
    const [yes, no] = latest.alt && pick === "B" ? [latest.alt, latest.main] : [latest.main, latest.alt];
    const r1 = await supabase.from("quotes").update({ status: "accepted" }).eq("id", yes.id);
    const r2 = no ? await supabase.from("quotes").update({ status: "declined" }).eq("id", no.id) : { error: null };
    if (r1.error || r2.error) setError((r1.error ?? r2.error)!.message);
  }
  const pickedAnnual = (pick: "A" | "B") => (latest?.alt && pick === "B" ? latest.alt.annual_usd : latest?.main.annual_usd) ?? null;
  const lastChannel = acts[0]?.channel ?? "email";

  return (
    <div className="close-plan">
      <div className="row space-between">
        <strong>Tiến độ chốt</strong>
        <span className="small muted">
          {STAGE_LABEL[deal.stage]} · {daysInStage === 0 ? "từ hôm nay" : `${daysInStage} ngày ở giai đoạn này`}
          {deal.expected_close ? ` · dự kiến ký ${fmtDay(deal.expected_close)}` : ""}
        </span>
      </div>
      {steps.length > 0 && (
        <ol className="close-steps">
          {steps.map((s) => {
            const st = done.has(s.step) ? "done" : current?.step === s.step ? "current" : "";
            return (
              <li key={s.step} className={st} aria-current={st === "current" ? "step" : undefined}>
                <span className="dot" aria-hidden="true">
                  {st === "done" ? "✓" : s.step}
                </span>
                {s.title}
              </li>
            );
          })}
        </ol>
      )}
      {latest && latestStatus && (
        <div className={exp?.urgent ? "quote-line urgent" : "quote-line"}>
          <span>
            <strong>{latest.alt ? baseNumber(latest.main.number) : latest.main.number}</strong> ·{" "}
            {latest.alt
              ? `A ${fmtMoney(latest.main.total, latest.main.currency)} / B ${fmtMoney(latest.alt.total, latest.alt.currency)}`
              : fmtMoney(latest.main.total, latest.main.currency)}{" "}
            · {latest.alt && latestStatus === "accepted" ? `Khách chọn ${variantLetter(chosenQuote(latest))}` : QUOTE_STATUS_LABEL[latestStatus]}
            {exp && ` · ${exp.text}`}
          </span>
          <span className="row nowrap">
            <a className="btn-link small" href={`/quotes/${latest.main.id}`} target="_blank" rel="noopener">
              In / PDF
            </a>
            {latestStatus === "sent" && (
              <button type="button" className="btn-link small" onClick={() => (setSending(latest), setMode("send"))}>
                Email gửi báo giá
              </button>
            )}
          </span>
        </div>
      )}
      <div className="row">
        <button
          type="button"
          className={["connected", "meeting"].includes(deal.stage) ? "btn-sm btn-primary" : "btn-sm"}
          onClick={() => setMode(mode === "quote" ? "" : "quote")}
        >
          <FileText aria-hidden="true" /> {latest ? "Tạo báo giá mới" : "Tạo báo giá"}
        </button>
        {deal.stage !== "commit" && (
          <button type="button" className={deal.stage === "proposal" ? "btn-sm btn-primary" : "btn-sm"} onClick={() => setMode(mode === "agree" ? "" : "agree")}>
            Khách đồng ý
          </button>
        )}
        <button type="button" className={deal.stage === "commit" ? "btn-sm btn-primary" : "btn-sm"} onClick={() => setMode(mode === "won" ? "" : "won")}>
          Đã ký hợp đồng
        </button>
      </div>

      {mode === "quote" && (
        <QuoteForm
          deal={deal}
          contacts={contacts}
          book={book}
          setError={setError}
          onCancel={() => setMode("")}
          onCreated={async (g) => {
            await reloadQuotes();
            setSending(g);
            setMode("send");
          }}
        />
      )}
      {mode === "send" && sending && (
        <SendQuote
          group={sending}
          deal={deal}
          contacts={contacts}
          sender={sender}
          busy={busy}
          onSent={async (contactId) => {
            const { main, alt } = sending;
            const label = alt ? baseNumber(main.number) : main.number;
            const amount = alt
              ? `A ${fmtMoney(main.total, main.currency)} / B ${fmtMoney(alt.total, alt.currency)}`
              : fmtMoney(main.total, main.currency);
            await log({
              channel: "email",
              outcome: "done",
              note: `Gửi báo giá ${label}: ${amount}`,
              contactId,
              step: QUOTE_STEP,
              patch: {
                next_action: `Theo dõi báo giá ${label}`,
                next_action_at: addDays(todayIso(), 2),
                ...(deal.expected_close ? {} : { expected_close: main.valid_until }),
              },
              msg: `Đã gửi báo giá ${label} → Đề xuất. Hai ngày nữa app nhắc gửi email theo dõi; báo giá hết hạn ${fmtDay(main.valid_until)}.`,
            });
            setMode("");
          }}
          onClose={() => setMode("")}
        />
      )}
      {mode === "agree" && (
        <AgreeForm
          pair={openPair}
          busy={busy}
          defaultDate={deal.expected_close && deal.expected_close >= todayIso() ? deal.expected_close : addDays(todayIso(), 7)}
          onCancel={() => setMode("")}
          onSubmit={async (date, pick) => {
            await acceptLatest(pick);
            const arr = openPair ? pickedAnnual(pick) : null;
            await log({
              channel: lastChannel,
              outcome: "positive",
              note: openPair ? `Khách chọn phương án ${pick} — chờ ký hợp đồng` : "Khách đồng ý — chờ ký hợp đồng",
              contactId: null,
              step: null,
              patch: {
                stage: "commit",
                next_action: "Gửi hợp đồng để khách ký",
                next_action_at: todayIso(),
                expected_close: date,
                ...(arr !== null ? { est_arr_usd: arr } : {}),
              },
              msg: "Khách đồng ý → Chờ ký. Việc hôm nay: gửi hợp đồng (mẫu email ở bước 19).",
            });
            setMode("");
          }}
        />
      )}
      {mode === "won" && (
        <WonForm
          pair={openPair}
          busy={busy}
          defaultArr={(latest && (openPair ? pickedAnnual("A") : chosenQuote(latest).annual_usd)) ?? deal.est_arr_usd}
          annualFor={pickedAnnual}
          onCancel={() => setMode("")}
          onSubmit={async (f) => {
            await acceptLatest(f.pick);
            await log({
              channel: "other",
              outcome: "positive",
              note: `Đã ký hợp đồng${f.arr ? ` · ARR ${fmtUsd(f.arr)}` : ""}`,
              contactId: null,
              step: SIGN_STEP,
              patch: {
                stage: "won",
                signed_at: f.signed,
                effective_at: f.effective,
                ...(f.arr !== null ? { est_arr_usd: f.arr } : {}),
                next_action: null,
                next_action_at: null,
              },
              msg: `Chúc mừng! ${deal.company_name} đã ký. App sẽ nhắc chốt gia hạn trước ngày hết hạn 90 ngày.`,
            });
          }}
        />
      )}

      {groups.length > 1 && (
        <details className="small">
          <summary>Báo giá đã tạo ({groups.length})</summary>
          <ul className="plain-list">
            {groups.map((g) => {
              const st = groupStatus(g);
              return (
                <li key={g.main.id} className="row space-between">
                  <span>
                    {g.alt ? baseNumber(g.main.number) : g.main.number} ·{" "}
                    {g.alt ? `A ${fmtMoney(g.main.total, g.main.currency)} / B ${fmtMoney(g.alt.total, g.alt.currency)}` : fmtMoney(g.main.total, g.main.currency)} · hạn{" "}
                    {fmtDay(g.main.valid_until)}
                  </span>
                  <span className="row nowrap">
                    <Badge tone={st === "accepted" ? "green" : st === "declined" ? "gray" : "blue"}>
                      {g.alt && st === "accepted" ? `Chọn ${variantLetter(chosenQuote(g))}` : QUOTE_STATUS_LABEL[st]}
                    </Badge>
                    <a className="btn-link small" href={`/quotes/${g.main.id}`} target="_blank" rel="noopener">
                      In
                    </a>
                  </span>
                </li>
              );
            })}
          </ul>
        </details>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ Form báo giá
interface LineDraft {
  name: string;
  detail: string;
  qty: string;
  price: string;
  unit: string;
}
const blankLine = (): LineDraft => ({ name: "", detail: "", qty: "1", price: "", unit: "năm" });
const fromBook = (it: PriceBook["items"][number]): LineDraft => ({
  name: it.name,
  detail: it.detail ?? "",
  qty: "1",
  price: String(it.unit_price),
  unit: it.unit ?? "năm",
});

const parseLines = (lines: LineDraft[]): (QuoteLine | null)[] =>
  lines.map((l) => {
    const qty = Number(l.qty.replace(",", "."));
    const price = parseAmount(l.price);
    return l.name.trim() && qty > 0 && price !== null
      ? { name: l.name.trim(), detail: l.detail.trim() || undefined, qty, unit_price: price, unit: l.unit.trim() || undefined }
      : null;
  });

/** Lý do khuyên dùng gợi ý từ ghi chú SPICED (vấn đề, ảnh hưởng); người dùng sửa trước khi gửi. */
const reasonFromSpiced = (s: Spiced | null | undefined) =>
  [s?.pain, s?.impact]
    .map((x) => x?.trim())
    .filter(Boolean)
    .join("; ")
    .slice(0, 200);

function LinesEditor({
  lines,
  setLines,
  book,
  currency,
  prefix,
}: {
  lines: LineDraft[];
  setLines: (f: (ls: LineDraft[]) => LineDraft[]) => void;
  book: PriceBook;
  currency: Currency;
  prefix: string;
}) {
  const set = (i: number, k: keyof LineDraft) => (e: { target: { value: string } }) =>
    setLines((ls) => ls.map((l, j) => (j === i ? { ...l, [k]: e.target.value } : l)));
  return (
    <>
      <div className="quote-lines">
        <div className="quote-line-head small muted" aria-hidden="true">
          <span>Gói / hạng mục</span>
          <span>SL</span>
          <span>Đơn giá ({currency})</span>
          <span>Đơn vị</span>
          <span />
        </div>
        {lines.map((l, i) => (
          <div key={i} className="quote-line-row">
            <div className="stack-tight">
              <input aria-label={`${prefix}Tên dòng ${i + 1}`} value={l.name} onChange={set(i, "name")} placeholder="Tên gói" />
              <input
                aria-label={`${prefix}Mô tả dòng ${i + 1}`}
                className="input-detail"
                value={l.detail}
                onChange={set(i, "detail")}
                placeholder="Mô tả: số người dùng, kênh, nền tảng…"
              />
            </div>
            <input aria-label={`${prefix}Số lượng dòng ${i + 1}`} inputMode="decimal" value={l.qty} onChange={set(i, "qty")} />
            <input aria-label={`${prefix}Đơn giá dòng ${i + 1}`} inputMode="decimal" value={l.price} onChange={set(i, "price")} placeholder="2.400" />
            <input aria-label={`${prefix}Đơn vị dòng ${i + 1}`} value={l.unit} onChange={set(i, "unit")} />
            <button
              type="button"
              className="btn-icon"
              aria-label={`${prefix}Xoá dòng ${i + 1}`}
              disabled={lines.length === 1}
              onClick={() => setLines((ls) => ls.filter((_, j) => j !== i))}
            >
              <Trash2 />
            </button>
          </div>
        ))}
      </div>
      <div className="row">
        {book.items.length > 0 && (
          <select
            className="input-sm quote-add"
            value=""
            aria-label={`${prefix}Thêm gói từ bảng giá`}
            onChange={(e) => {
              const it = book.items[Number(e.target.value)];
              if (it) setLines((ls) => [...ls, fromBook(it)]);
            }}
          >
            <option value="">+ Thêm gói từ bảng giá…</option>
            {book.items.map((it, i) => (
              <option key={i} value={i}>
                {it.name} — {fmtMoney(it.unit_price, book.currency)}
                {it.unit ? `/${it.unit}` : ""}
              </option>
            ))}
          </select>
        )}
        <button type="button" className="btn-sm" disabled={lines.length >= 20} onClick={() => setLines((ls) => [...ls, blankLine()])}>
          <Plus aria-hidden="true" /> Dòng trống
        </button>
      </div>
    </>
  );
}

function QuoteForm({
  deal,
  contacts,
  book,
  setError,
  onCancel,
  onCreated,
}: {
  deal: DealRow;
  contacts: ContactLite[];
  book: PriceBook;
  setError: (s: string | null) => void;
  onCancel: () => void;
  onCreated: (g: QuoteGroup) => Promise<void>;
}) {
  const [lines, setLines] = useState<LineDraft[]>(() => [book.items.length ? fromBook(book.items[0]) : blankLine()]);
  // Phương án B (khởi đầu): mặc định lấy gói thứ hai trong bảng giá nếu có.
  const [withAlt, setWithAlt] = useState(false);
  const [altLines, setAltLines] = useState<LineDraft[]>(() => [book.items.length > 1 ? fromBook(book.items[1]) : blankLine()]);
  const [reason, setReason] = useState(() => reasonFromSpiced(deal.spiced));
  const [withNote, setWithNote] = useState(true);
  const [currency, setCurrency] = useState<Currency>(book.currency);
  const [discount, setDiscount] = useState("0");
  const [validUntil, setValidUntil] = useState(addDays(todayIso(), book.valid_days));
  const [terms, setTerms] = useState(book.terms);
  const [contactId, setContactId] = useState((contacts.find(canEmail) ?? contacts[0])?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const parsed = parseLines(lines);
  const parsedAlt = parseLines(altLines);
  const disc = Math.min(100, Math.max(0, Number(discount.replace(",", ".")) || 0));
  const ok = parsed.filter((x): x is QuoteLine => !!x);
  const okAlt = parsedAlt.filter((x): x is QuoteLine => !!x);
  const totals = quoteTotals(ok, disc, currency);
  const totalsAlt = quoteTotals(okAlt, disc, currency);
  const note = withAlt && withNote && book.upgrade_note.trim() ? book.upgrade_note.trim() : null;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setProblem(null);
    const tag = withAlt ? "Phương án A, " : "";
    const bad = parsed.findIndex((x) => !x);
    if (bad >= 0) return setProblem(`${tag}dòng ${bad + 1}: cần tên gói, số lượng lớn hơn 0 và đơn giá (ví dụ 2400 hoặc 2.400).`);
    const badAlt = withAlt ? parsedAlt.findIndex((x) => !x) : -1;
    if (badAlt >= 0) return setProblem(`Phương án B, dòng ${badAlt + 1}: cần tên gói, số lượng lớn hơn 0 và đơn giá.`);
    if (withAlt && !okAlt.length) return setProblem("Phương án B cần ít nhất một dòng.");
    if (validUntil < todayIso()) return setProblem("Ngày hết hạn báo giá phải từ hôm nay trở đi.");
    setBusy(true);
    let createdA: Quote | null = null;
    try {
      const contact = contacts.find((c) => c.id === contactId);
      const common = {
        deal_id: deal.id,
        currency,
        discount_pct: disc,
        valid_until: validUntil,
        terms: terms.trim() || null,
        contact_name: contact?.full_name ?? null,
      };
      const annual = toAnnualUsd(totals.total, currency, book.usd_vnd);
      const ins = await supabase
        .from("quotes")
        .insert({
          ...common,
          items: ok,
          annual_usd: annual,
          ...(withAlt ? { variant: "recommended", reason: reason.trim() || null, upgrade_note: note } : {}),
        })
        .select()
        .single();
      if (ins.error) throw ins.error;
      const a = ins.data as Quote;
      createdA = a;
      let b: Quote | null = null;
      if (withAlt) {
        // Thêm B sau A (số của B lấy theo A). B lỗi thì xoá A để không còn báo giá lẻ.
        const insB = await supabase
          .from("quotes")
          .insert({
            ...common,
            items: okAlt,
            annual_usd: toAnnualUsd(totalsAlt.total, currency, book.usd_vnd),
            variant: "starter",
            pair_id: a.id,
            upgrade_note: note,
          })
          .select()
          .single();
        if (insB.error) throw insB.error;
        b = insB.data as Quote;
      }
      createdA = null;
      const label = b ? baseNumber(a.number) : a.number;
      const up = await supabase
        .from("deals")
        .update({ est_arr_usd: annual, next_action: `Gửi báo giá ${label} cho khách`, next_action_at: todayIso() })
        .eq("id", deal.id);
      if (up.error) throw up.error;
      await onCreated({ main: a, alt: b });
    } catch (err) {
      if (createdA) await supabase.from("quotes").delete().eq("id", createdA.id);
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="quote-form" onSubmit={(e) => void submit(e)}>
      <div className="row space-between">
        <strong>Báo giá cho {deal.company_name}</strong>
        {book.items.length === 0 && <span className="small muted">Bảng giá trống — điền giá ở Cài đặt → Bảng giá để chọn nhanh.</span>}
      </div>
      <label className="row nowrap">
        <input type="checkbox" checked={withAlt} onChange={(e) => setWithAlt(e.target.checked)} />
        Thêm phương án khởi đầu (báo giá A khuyên dùng, B khởi đầu)
      </label>
      {withAlt && <strong className="quote-option-title">Phương án A · Khuyên dùng</strong>}
      <LinesEditor lines={lines} setLines={setLines} book={book} currency={currency} prefix={withAlt ? "Phương án A, " : ""} />
      {withAlt && (
        <>
          <label>
            Vì sao khuyên dùng (khách đọc thấy, tối đa 200 ký tự)
            <input
              maxLength={200}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ví dụ: đủ cho cả 3 kênh và quảng cáo, không phải mua thêm trong năm"
            />
          </label>
          <strong className="quote-option-title">Phương án B · Khởi đầu</strong>
          <LinesEditor lines={altLines} setLines={setAltLines} book={book} currency={currency} prefix="Phương án B, " />
          {book.upgrade_note.trim() ? (
            <label className="row nowrap">
              <input type="checkbox" checked={withNote} onChange={(e) => setWithNote(e.target.checked)} />
              Kèm mục “Mở rộng khi cần”: {book.upgrade_note.trim()}
            </label>
          ) : (
            <span className="small muted">Chưa có ghi chú mở rộng (Cài đặt → Bảng giá) nên báo giá không có mục “Mở rộng khi cần”.</span>
          )}
        </>
      )}
      <div className="form-grid">
        <label>
          Tiền tệ
          <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
            <option value="USD">USD</option>
            <option value="VND">VND</option>
          </select>
        </label>
        <label>
          Giảm giá (%)
          <input inputMode="decimal" value={discount} onChange={(e) => setDiscount(e.target.value)} />
        </label>
        <label>
          Hiệu lực đến
          <input type="date" value={validUntil} min={todayIso()} onChange={(e) => setValidUntil(e.target.value)} />
        </label>
        {contacts.length > 0 && (
          <label>
            Người nhận
            <select value={contactId} onChange={(e) => setContactId(e.target.value)}>
              {contacts.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.full_name ?? c.email}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <label>
        Điều khoản
        <textarea rows={4} value={terms} onChange={(e) => setTerms(e.target.value)} />
      </label>
      <div className="quote-total">
        {withAlt && <span>A:</span>}
        <span>Tạm tính {fmtMoney(totals.subtotal, currency)}</span>
        {disc > 0 && <span>Giảm {disc}%: −{fmtMoney(totals.discount, currency)}</span>}
        <strong>Tổng {fmtMoney(totals.total, currency)}</strong>
        {currency === "VND" && <span className="small muted">≈ {fmtUsd(toAnnualUsd(totals.total, "VND", book.usd_vnd))} (tỷ giá {book.usd_vnd.toLocaleString("vi-VN")})</span>}
      </div>
      {withAlt && (
        <div className="quote-total">
          <span>B:</span>
          <strong>Tổng {fmtMoney(totalsAlt.total, currency)}</strong>
        </div>
      )}
      {problem && <Notice kind="error">{problem}</Notice>}
      <div className="row">
        <button type="submit" className="btn-primary" disabled={busy || !ok.length}>
          {busy ? "Đang tạo…" : "Tạo báo giá"}
        </button>
        <button type="button" onClick={onCancel}>
          Huỷ
        </button>
        <span className="small muted">
          Tạo xong: in / lưu PDF và soạn sẵn email có số tiền. ARR dự kiến của deal cập nhật theo tổng{withAlt ? " phương án A" : ""}.
        </span>
      </div>
    </form>
  );
}

// ------------------------------------------------------------------ Gửi báo giá
function SendQuote({
  group,
  deal,
  contacts,
  sender,
  busy,
  onSent,
  onClose,
}: {
  group: QuoteGroup;
  deal: DealRow;
  contacts: ContactLite[];
  sender: Sender;
  busy: boolean;
  onSent: (contactId: string | null) => Promise<void>;
  onClose: () => void;
}) {
  const withEmail = contacts.filter(canEmail);
  const [contactId, setContactId] = useState((withEmail[0] ?? contacts[0])?.id ?? "");
  const contact = contacts.find((c) => c.id === contactId) ?? null;
  const quote = group.main;
  const label = group.alt ? baseNumber(quote.number) : quote.number;
  const draft = useMemo(
    () =>
      quoteEmail(
        group.main,
        { ...addressFor(contact?.full_name ?? null, deal.company_name), cong_ty: deal.company_name, chu_ky: signature(sender) },
        group.alt,
      ),
    [group, contact?.full_name, deal.company_name, sender],
  );
  const [subject, setSubject] = useState(draft.subject);
  const [body, setBody] = useState(draft.body);
  useEffect(() => {
    setSubject(draft.subject);
    setBody(draft.body);
  }, [draft]);
  const [copied, setCopied] = useState(false);
  const mailto = contact?.email
    ? `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : null;

  return (
    <div className="compose">
      <div className="row space-between">
        <strong>Gửi báo giá {label}</strong>
        {contacts.length > 0 && (
          <select className="input-sm" value={contactId} onChange={(e) => setContactId(e.target.value)} aria-label="Người nhận">
            {contacts.map((c) => (
              <option key={c.id} value={c.id}>
                {c.full_name ?? c.email}
                {c.email ? "" : " (chưa có email)"}
              </option>
            ))}
          </select>
        )}
      </div>
      <ol className="small steps-inline">
        <li>
          Bấm{" "}
          <a href={`/quotes/${quote.id}`} target="_blank" rel="noopener">
            In / Lưu PDF
          </a>{" "}
          → chọn “Lưu dưới dạng PDF”.
        </li>
        <li>Mở email, đính kèm file PDF, gửi.</li>
        <li>Bấm “✓ Đã gửi báo giá”: app chuyển khách sang Đề xuất và hẹn ngày gửi email theo dõi.</li>
      </ol>
      <label>
        Tiêu đề
        <input value={subject} onChange={(e) => setSubject(e.target.value)} />
      </label>
      <label>
        Nội dung
        <textarea rows={14} value={body} onChange={(e) => setBody(e.target.value)} />
      </label>
      <div className="row">
        <a className="btn" href={`/quotes/${quote.id}`} target="_blank" rel="noopener">
          <FileText aria-hidden="true" /> In / Lưu PDF
        </a>
        {mailto && (
          <a className="btn" href={mailto}>
            Mở email
          </a>
        )}
        <button
          type="button"
          onClick={() =>
            void navigator.clipboard?.writeText(`${subject}\n\n${body}`).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            })
          }
        >
          <Copy aria-hidden="true" /> {copied ? "Đã chép" : "Chép nội dung"}
        </button>
        <button type="button" className="btn-primary" disabled={busy} onClick={() => void onSent(contactId || null)}>
          ✓ Đã gửi báo giá
        </button>
        <button type="button" className="btn-link small" onClick={onClose}>
          Để sau
        </button>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ Khách đồng ý / Đã ký
/** Chọn phương án A/B khi báo giá có hai phương án. */
function PickOption({ pair, pick, setPick }: { pair: QuoteGroup; pick: "A" | "B"; setPick: (p: "A" | "B") => void }) {
  return (
    <fieldset className="pick-option">
      <legend>Khách chọn</legend>
      {(["A", "B"] as const).map((k) => {
        const q = k === "A" ? pair.main : pair.alt!;
        return (
          <label key={k} className="row nowrap">
            <input type="radio" name="pick-option" checked={pick === k} onChange={() => setPick(k)} />
            Phương án {k} ({k === "A" ? "khuyên dùng" : "khởi đầu"}): {fmtMoney(q.total, q.currency)}
          </label>
        );
      })}
    </fieldset>
  );
}

function AgreeForm({
  pair,
  busy,
  defaultDate,
  onCancel,
  onSubmit,
}: {
  pair: QuoteGroup | null;
  busy: boolean;
  defaultDate: string;
  onCancel: () => void;
  onSubmit: (date: string, pick: "A" | "B") => Promise<void>;
}) {
  const [date, setDate] = useState(defaultDate);
  const [pick, setPick] = useState<"A" | "B">("A");
  return (
    <form
      className="inline-form"
      onSubmit={(e) => {
        e.preventDefault();
        void onSubmit(date || defaultDate, pick);
      }}
    >
      {pair && <PickOption pair={pair} pick={pick} setPick={setPick} />}
      <label>
        Ngày dự kiến ký
        <input type="date" value={date} min={todayIso()} onChange={(e) => setDate(e.target.value)} />
      </label>
      <button type="submit" className="btn-primary" disabled={busy}>
        Chuyển sang Chờ ký
      </button>
      <button type="button" onClick={onCancel}>
        Huỷ
      </button>
      <span className="small muted">Gửi hợp đồng ngay hôm nay khi khách còn “nóng”.</span>
    </form>
  );
}

function WonForm({
  pair,
  busy,
  defaultArr,
  annualFor,
  onCancel,
  onSubmit,
}: {
  pair: QuoteGroup | null;
  busy: boolean;
  defaultArr: number | null;
  annualFor: (pick: "A" | "B") => number | null;
  onCancel: () => void;
  onSubmit: (f: { signed: string; effective: string; arr: number | null; pick: "A" | "B" }) => Promise<void>;
}) {
  const [signed, setSigned] = useState(todayIso());
  const [effective, setEffective] = useState(todayIso());
  const [arr, setArr] = useState(defaultArr !== null ? String(defaultArr) : "");
  const [pick, setPickState] = useState<"A" | "B">("A");
  const setPick = (p: "A" | "B") => {
    setPickState(p);
    const v = annualFor(p);
    if (v !== null) setArr(String(v));
  };
  const [problem, setProblem] = useState<string | null>(null);
  return (
    <form
      className="inline-form"
      onSubmit={(e) => {
        e.preventDefault();
        const v = arr.trim() ? parseAmount(arr) : null;
        if (arr.trim() && v === null) return setProblem(`Không đọc được số tiền “${arr}”.`);
        void onSubmit({ signed, effective: effective || signed, arr: v, pick });
      }}
    >
      {pair && <PickOption pair={pair} pick={pick} setPick={setPick} />}
      <label>
        Ngày ký
        <input type="date" value={signed} max={todayIso()} onChange={(e) => setSigned(e.target.value)} required />
      </label>
      <label>
        Ngày hiệu lực
        <input type="date" value={effective} onChange={(e) => setEffective(e.target.value)} />
      </label>
      <label>
        ARR (USD)
        <input inputMode="decimal" value={arr} onChange={(e) => setArr(e.target.value)} placeholder="2.400" />
      </label>
      <button type="submit" className="btn-primary" disabled={busy}>
        Đánh dấu Thắng
      </button>
      <button type="button" onClick={onCancel}>
        Huỷ
      </button>
      {problem && <Notice kind="error">{problem}</Notice>}
    </form>
  );
}
