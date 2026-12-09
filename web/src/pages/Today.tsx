import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { supabase } from "../lib/supabase";
import { useAuth } from "../lib/auth";
import { SEGMENT_LABEL } from "../lib/format";
import { rememberFilter, rememberedFilter, useSettings } from "../lib/settings";
import {
  CHANNEL_LABEL,
  DEFAULT_NEW_PER_DAY,
  LOST_REASON_LABEL,
  OPEN_STAGES,
  RENEWAL_WINDOW_DAYS,
  STAGE_LABEL,
  progressText,
  addDays,
  dueState,
  fmtDay,
  fmtUsd,
  getCadence,
  isTalking,
  leadRank,
  nextMove,
  todayIso,
  type DealRow,
} from "../lib/pipeline";
import { EmptyState, Notice, PageHeader, Spinner } from "../components/ui";
import { DealPanel } from "../components/DealPanel";
import { DisqualifyDialog } from "../components/Disqualify";
import { Ban, Mail } from "lucide-react";
import { QuickEmail, hasQuickEmail } from "../components/QuickEmail";
import { baseNumber, expiryText, fmtMoney, QUOTE_EXPIRY_WARN_DAYS, type Quote } from "../lib/quotes";

type OpenQuote = Pick<Quote, "deal_id" | "number" | "valid_until" | "total" | "currency" | "variant">;
/** Khách đang chốt: gần ký nhất lên trước. */
const HOT_RANK: Partial<Record<DealRow["stage"], number>> = { commit: 0, proposal: 1, meeting: 2, connected: 3 };

interface Task {
  row: DealRow;
  title: string;
  date: string | null;
  action: string;
  extra?: string;
}

export function TodayPage() {
  const { session, isAdmin } = useAuth();
  const { settings, save } = useSettings();
  const cadence = getCadence(settings);
  const [params, setParams] = useSearchParams();
  const [rows, setRows] = useState<DealRow[] | null>(null);
  const [renewals, setRenewals] = useState<DealRow[]>([]);
  const [quotes, setQuotes] = useState<Map<string, OpenQuote>>(new Map());
  const [error, setError] = useState<string | null>(null);
  const [mine, setMine] = useState(() => rememberedFilter("today.mine") === "1");
  useEffect(() => rememberFilter("today.mine", mine ? "1" : ""), [mine]);
  // Số lead mới mỗi ngày: lưu trong settings.daily_digest để email nhắc việc dùng cùng con số.
  const digestCfg = (settings["daily_digest"] ?? {}) as { new_per_day?: number };
  const savedPerDay = Number.isInteger(digestCfg.new_per_day) && digestCfg.new_per_day! > 0 ? digestCfg.new_per_day! : null;
  const [localPerDay, setLocalPerDay] = useState(() => {
    const n = Number(rememberedFilter("today.newPerDay"));
    return Number.isInteger(n) && n > 0 ? n : DEFAULT_NEW_PER_DAY;
  });
  const perDay = savedPerDay ?? localPerDay;
  const setPerDay = (n: number) => {
    setLocalPerDay(n);
    rememberFilter("today.newPerDay", String(n));
    if (isAdmin) void save("daily_digest", { ...(settings["daily_digest"] as object | undefined), new_per_day: n });
  };
  const [showAllNew, setShowAllNew] = useState(false);
  const openId = params.get("deal");
  const [queue, setQueue] = useState<string[] | null>(null);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);
  const [disq, setDisq] = useState<{ id: string; name: string } | null>(null);
  const onDisqualify = (r: DealRow) => setDisq({ id: r.company_id, name: r.company_name });
  const tab = (params.get("tab") as "qualify" | "touches" | null) ?? undefined;

  const load = useCallback(async () => {
    const [openRes, wonRes, quoteRes] = await Promise.all([
      supabase.from("deal_board").select("*").in("stage", [...OPEN_STAGES, "nurture"]).limit(3000),
      supabase
        .from("deal_board")
        .select("*")
        .eq("stage", "won")
        .not("renewal_at", "is", null)
        .lte("renewal_at", addDays(todayIso(), RENEWAL_WINDOW_DAYS))
        .order("renewal_at"),
      supabase
        .from("quotes")
        .select("deal_id,number,valid_until,total,currency,variant")
        .eq("status", "sent")
        .order("created_at", { ascending: false })
        .limit(1000),
    ]);
    if (openRes.error || wonRes.error) setError((openRes.error ?? wonRes.error)!.message);
    setRows((openRes.data ?? []) as DealRow[]);
    setRenewals((wonRes.data ?? []) as DealRow[]);
    // Báo giá mới nhất còn chờ của mỗi deal (lỗi bảng báo giá không chặn trang Hôm nay).
    const m = new Map<string, OpenQuote>();
    // Báo giá hai phương án: hiện phương án khuyên dùng (A), không hiện B.
    for (const q of (quoteRes.data ?? []) as OpenQuote[]) {
      const cur = m.get(q.deal_id);
      if (!cur || (cur.variant === "starter" && q.variant === "recommended" && baseNumber(cur.number) === baseNumber(q.number))) m.set(q.deal_id, q);
    }
    setQuotes(m);
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const scoped = useMemo(
    () => (rows ?? []).filter((r) => !mine || r.owner_id === session?.user.id || (!r.owner_id && r.created_by === session?.user.id)),
    [rows, mine, session],
  );
  const t = todayIso();
  const isNew = (r: DealRow) => r.stage === "new" || r.stage === "research";
  const byDate = (a: Task, b: Task) => (a.date ?? "9") < (b.date ?? "9") ? -1 : (a.date ?? "9") > (b.date ?? "9") ? 1 : leadRank(a.row) - leadRank(b.row);
  // Khách đang chốt luôn đứng trước khách đang tiếp cận: gần ký nhất làm trước.
  const hotFirst = (a: Task, b: Task) => (HOT_RANK[a.row.stage] ?? 9) - (HOT_RANK[b.row.stage] ?? 9) || byDate(a, b);
  const quoteNote = (r: DealRow) => {
    const q = quotes.get(r.id);
    return q ? `${q.number} ${fmtMoney(q.total, q.currency)} · ${expiryText(q.valid_until).text.replace("Báo giá ", "")}` : undefined;
  };
  const task = (r: DealRow, action = "Làm"): Task => {
    const m = nextMove(r, cadence);
    const hot = isTalking(r.stage);
    const extra = hot
      ? [r.est_arr_usd ? `ARR ${fmtUsd(r.est_arr_usd)}` : null, quoteNote(r)].filter(Boolean).join(" · ") || undefined
      : m.channel ? CHANNEL_LABEL[m.channel] : undefined;
    return { row: r, title: m.title, date: m.due, action, extra };
  };

  // Điểm chạm đến hạn (khách đã bắt đầu tiếp cận).
  const dueRows = scoped.filter((r) => !isNew(r) && r.next_action_at && r.next_action_at <= t);
  // Báo giá sắp hết hạn: kéo vào việc hôm nay dù việc đã hẹn ngày khác — hạn chót là lúc dễ chốt nhất.
  const expiring = scoped
    .filter((r) => isTalking(r.stage) && !dueRows.includes(r))
    .filter((r) => {
      const q = quotes.get(r.id);
      return q && q.valid_until <= addDays(t, QUOTE_EXPIRY_WARN_DAYS);
    })
    .map((r): Task => ({ ...task(r), title: `Email chốt trước khi báo giá hết hạn`, date: t }));
  const due = [...dueRows.map((r) => task(r)), ...expiring].sort(hotFirst);
  // Lead mới: mỗi ngày gửi email mở lời cho vài lead ưu tiên nhất.
  const allNew = scoped.filter(isNew).sort((a, b) => leadRank(a) - leadRank(b));
  const startedToday = scoped.filter((r) => r.stage === "outreach" && r.cadence_started_at === t).length;
  const quota = Math.max(0, perDay - startedToday);
  const todayNew = allNew.slice(0, quota).map((r) => ({ ...task(r, "Gửi email"), date: t }));
  const waitingNew = allNew.slice(quota);
  const todayTasks = [...due, ...todayNew];
  const inToday = new Set(todayTasks.map((x) => x.row.id));
  const hotRows = scoped.filter((r) => isTalking(r.stage));
  const hotArr = hotRows.reduce((n, r) => n + (r.est_arr_usd ?? 0), 0);
  const hotWaiting = hotRows
    .filter((r) => !inToday.has(r.id))
    .map((r) => task(r, "Mở"))
    .sort(hotFirst);
  const soon = scoped
    .filter((r) => !isNew(r) && !isTalking(r.stage) && r.next_action_at && r.next_action_at > t && r.next_action_at <= addDays(t, 3))
    .map((r) => task(r, "Mở"))
    .sort(byDate);
  const noPlan = scoped
    .filter((r) => !isNew(r) && !isTalking(r.stage) && OPEN_STAGES.includes(r.stage) && !r.next_action_at)
    .map((r) => task(r, "Đặt lịch"));
  const renewTasks = renewals.map((r) => ({
    row: r,
    title: `Email chốt gia hạn${r.est_arr_usd ? ` · ARR ${fmtUsd(r.est_arr_usd)}` : ""}`,
    date: r.renewal_at,
    action: "Mở",
    extra: "hết hạn hợp đồng",
  }));

  // Gửi từ email gợi ý ngay trên danh sách: báo kết quả rồi tải lại (lead chuyển sang việc kế tiếp).
  const quickSent = (msg: string) => {
    setDoneMsg(msg);
    void load();
  };
  const open = (id: string, tabName: "qualify" | "touches") =>
    setParams((p) => {
      p.set("deal", id);
      p.set("tab", tabName);
      return p;
    });
  const close = useCallback(
    () =>
      setParams((p) => {
        p.delete("deal");
        p.delete("tab");
        return p;
      }),
    [setParams],
  );

  return (
    <section>
      <PageHeader
        title="Hôm nay"
        description="Những việc nên làm hôm nay. Bấm “Email gợi ý” cạnh từng lead để xem và gửi email soạn sẵn ngay tại đây, hoặc “Bắt đầu” để mở lần lượt từng khách."
        actions={
          <label className="checkbox inline">
            <input type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} />
            Chỉ việc của tôi
          </label>
        }
      />
      {error && <Notice kind="error">{error}</Notice>}
      {doneMsg && <Notice kind="ok">{doneMsg}</Notice>}
      {!rows ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <div className="card start-session">
          <div>
            <strong>Pipeline chưa có khách nào</strong>
            <div className="small muted">Tìm công ty trên Google hoặc nhập file lead có sẵn. Khách mới sẽ hiện ở đây để gửi email mở lời.</div>
          </div>
          <div className="row nowrap">
            <Link className="btn btn-primary" to="/search">
              Tìm khách mới
            </Link>
            <Link className="btn" to="/import">
              Nhập file
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="card start-session">
            <div>
              <strong>
                {todayTasks.length ? `Hôm nay có ${todayTasks.length} việc` : "Hôm nay đã xong việc"}
              </strong>
              <div className="small muted">
                {due.length} điểm chạm đến hạn · {todayNew.length} lead mới gửi email mở lời
                {startedToday ? ` (đã gửi ${startedToday} hôm nay)` : ""}
              </div>
              {hotRows.length > 0 && (
                <div className="small hot-summary">
                  Đang chốt <strong>{hotRows.length}</strong> khách{hotArr > 0 ? <> · ARR <strong>{fmtUsd(hotArr)}</strong></> : null} — làm trước
                  tiên, gần ký nhất lên đầu.
                </div>
              )}
              <label className="row small per-day">
                Lead mới mỗi ngày
                <select className="input-sm" value={perDay} onChange={(e) => setPerDay(Number(e.target.value))}>
                  {[1, 2, 3, 5, 10].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button
              type="button"
              className="btn-primary"
              disabled={!todayTasks.length}
              onClick={() => {
                setDoneMsg(null);
                setQueue(todayTasks.map((x) => x.row.id));
                open(todayTasks[0].row.id, "touches");
              }}
            >
              Bắt đầu
            </button>
          </div>

          <TaskList
            cadence={cadence}
            title="Việc hôm nay"
            empty="Không còn việc nào hôm nay. Làm tốt lắm!"
            tasks={todayTasks}
            onOpen={(id) => open(id, "touches")}
            onDisqualify={onDisqualify}
            onQuickSent={quickSent}
          />
          {hotWaiting.length > 0 && (
            <TaskList
            cadence={cadence}
              title="Khách đang chốt — chưa tới hạn"
              hint="Khách đã trả lời, đang đi tới ký. Có tin mới thì mở ngay; báo giá sắp hết hạn sẽ tự lên Việc hôm nay."
              empty=""
              tasks={hotWaiting}
              onOpen={(id) => open(id, "touches")}
            />
          )}
          {renewTasks.length > 0 && (
            <TaskList cadence={cadence} title={`Sắp gia hạn hợp đồng (${RENEWAL_WINDOW_DAYS} ngày tới)`} empty="" tasks={renewTasks} onOpen={(id) => open(id, "touches")} />
          )}
          {noPlan.length > 0 && (
            <TaskList cadence={cadence} title="Chưa đặt việc tiếp theo" empty="" tasks={noPlan} onOpen={(id) => open(id, "touches")} />
          )}
          <TaskList cadence={cadence} title="3 ngày tới" empty="Chưa có lịch trong 3 ngày tới." tasks={soon} onOpen={(id) => open(id, "touches")} />
          {waitingNew.length > 0 && (
            <TaskList
            cadence={cadence}
              title="Lead mới đang chờ tới lượt"
              hint="Xếp theo hạng A/B/C rồi nhóm khách (đài → MCN → production house → hãng phim → nhãn hàng). Muốn gửi thêm hôm nay thì bấm Gửi email."
              empty=""
              tasks={(showAllNew ? waitingNew : waitingNew.slice(0, 5)).map((r) => ({ ...task(r, "Gửi email"), date: null }))}
              more={showAllNew ? 0 : waitingNew.length - 5}
              onMore={() => setShowAllNew(true)}
              onOpen={(id) => open(id, "touches")}
              onDisqualify={onDisqualify}
              onQuickSent={quickSent}
            />
          )}
        </>
      )}
      {disq && (
        <DisqualifyDialog
          companies={[disq]}
          onClose={() => setDisq(null)}
          onDone={(msg) => {
            setDisq(null);
            setDoneMsg(`${msg} Danh sách này lưu ở trang Công ty (ô “Chỉ xem công ty đã đánh dấu không phù hợp”).`);
            void load();
          }}
        />
      )}
      {openId && (
        <DealPanel
          dealId={openId}
          initialTab={tab}
          onClose={() => {
            setQueue(null);
            close();
          }}
          onChanged={() => void load()}
          queue={
            queue && queue.includes(openId)
              ? {
                  pos: queue.indexOf(openId) + 1,
                  total: queue.length,
                  autoNext: true,
                  prev: () => {
                    const i = queue.indexOf(openId);
                    if (i > 0) open(queue[i - 1], "touches");
                  },
                  next: () => {
                    const i = queue.indexOf(openId);
                    if (i < queue.length - 1) open(queue[i + 1], "touches");
                    else {
                      setQueue(null);
                      close();
                      setDoneMsg(`Xong ${queue.length} việc hôm nay. Làm tốt lắm!`);
                    }
                  },
                }
              : undefined
          }
        />
      )}
    </section>
  );
}

function TaskList({
  cadence,
  title,
  hint,
  empty,
  tasks,
  more = 0,
  onMore,
  onOpen,
  onDisqualify,
  onQuickSent,
}: {
  cadence: ReturnType<typeof getCadence>;
  title: string;
  hint?: string;
  empty: string;
  tasks: Task[];
  more?: number;
  onMore?: () => void;
  onOpen: (id: string) => void;
  /** Nút “Không phù hợp” cho lead chưa liên hệ (loại ngay từ đầu, lưu ở trang Công ty). */
  onDisqualify?: (row: DealRow) => void;
  /** Có thì mỗi lead ở chặng tiếp cận có nút “Email gợi ý” mở email soạn sẵn ngay dưới dòng. */
  onQuickSent?: (msg: string) => void;
}) {
  const [openMail, setOpenMail] = useState<Set<string>>(new Set());
  const mailable = onQuickSent ? tasks.filter((x) => hasQuickEmail(x.row, cadence)).map((x) => x.row.id) : [];
  const allOpen = mailable.length > 0 && mailable.every((id) => openMail.has(id));
  const toggle = (id: string) =>
    setOpenMail((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  return (
    <div className="card">
      <h2 className="row space-between">
        <span>
          {title} <span className="count">{tasks.length + Math.max(0, more)}</span>
        </span>
        {mailable.length > 0 && (
          <button type="button" className="btn-link small" onClick={() => setOpenMail(allOpen ? new Set() : new Set(mailable))}>
            <Mail aria-hidden="true" /> {allOpen ? "Ẩn email gợi ý" : `Xem email gợi ý (${mailable.length})`}
          </button>
        )}
      </h2>
      {hint && <p className="small muted">{hint}</p>}
      {tasks.length === 0 ? (
        <EmptyState title={empty} />
      ) : (
        <ul className="tasks">
          {tasks.map(({ row: r, title: what, date, action, extra }) => (
            <li key={r.id}>
              <div className="task-line">
              <button type="button" className="task" onClick={() => onOpen(r.id)}>
                <span className={`tier tier-${r.tier ?? "none"}`}>{r.tier ?? "?"}</span>
                <span className="task-main">
                  <strong>{r.company_name}</strong>
                  <span className="task-next">
                    → {what}
                    {extra ? <span className="small muted"> · {extra}</span> : null}
                  </span>
                  <span className="small muted">
                    {r.segment ? SEGMENT_LABEL[r.segment] : "Chưa phân nhóm"}
                    {r.city ? ` · ${r.city}` : ""} · {STAGE_LABEL[r.stage]} · {progressText(r, cadence)}
                    {r.stage === "nurture" && r.lost_reason_code ? ` · từ chối vì ${LOST_REASON_LABEL[r.lost_reason_code].toLowerCase()}` : ""}
                  </span>
                </span>
                <span className="task-side">
                  {date && <span className={`due due-${dueState(date)} small`}>{fmtDay(date)}</span>}
                  <span className={dueState(date) === "overdue" || dueState(date) === "today" ? "btn btn-primary btn-sm" : "btn btn-sm"}>{action}</span>
                </span>
              </button>
              {mailable.includes(r.id) && (
                <button
                  type="button"
                  className={openMail.has(r.id) ? "task-x task-mail on" : "task-x task-mail"}
                  title="Xem email gợi ý ngay tại đây"
                  aria-expanded={openMail.has(r.id)}
                  aria-label={`${r.company_name}: email gợi ý`}
                  onClick={() => toggle(r.id)}
                >
                  <Mail aria-hidden="true" />
                  <span>Email gợi ý</span>
                </button>
              )}
              {onDisqualify && r.touches === 0 && (
                <button
                  type="button"
                  className="task-x"
                  title="Không phù hợp: ghi lý do, bỏ khỏi pipeline, lưu ở trang Công ty"
                  aria-label={`${r.company_name}: không phù hợp`}
                  onClick={() => onDisqualify(r)}
                >
                  <Ban aria-hidden="true" />
                  <span>Không phù hợp</span>
                </button>
              )}
              </div>
              {onQuickSent && openMail.has(r.id) && (
                <QuickEmail
                  row={r}
                  onOpen={() => onOpen(r.id)}
                  onSent={(msg) => {
                    toggle(r.id);
                    onQuickSent(msg);
                  }}
                />
              )}
            </li>
          ))}
        </ul>
      )}
      {more > 0 && (
        <button type="button" className="btn-link small show-more" onClick={onMore}>
          Hiện thêm {more}
        </button>
      )}
    </div>
  );
}
