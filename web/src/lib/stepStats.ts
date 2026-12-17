// Hiệu quả từng email tiếp cận (spec 009). Hàm thuần, không gọi Supabase, để dễ kiểm tra.

export interface StepAct {
  deal_id: string;
  channel: string;
  outcome: string;
  step: number | null;
  happened_at: string;
}

export interface StepRow {
  step: number;
  sent: number; // số khách đã nhận email bước này trong khoảng
  replied: number; // số khách trả lời lần đầu ngay sau email này
  positive: number; // trong số trả lời, khách có lúc được ghi "Quan tâm"
  negative: number; // khách từ chối ngay sau email này, chưa từng trả lời trước đó
}

/** Ngày bắt đầu dùng bộ email mẫu v9 (gộp vào main 13/12/2026). */
export const TEMPLATE_V9_DAY = "2026-12-13";
/** Dưới ngưỡng này thì chưa nên đọc tỉ lệ. */
export const MIN_SENT = 5;

/** Ngày theo giờ Việt Nam (YYYY-MM-DD). */
export const vnDay = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3_600_000).toISOString().slice(0, 10);

const isReply = (a: StepAct) => a.outcome === "replied" || a.outcome === "positive";

/**
 * Lần trả lời (hoặc từ chối) đầu tiên được tính cho email tiếp cận gần nhất gửi TRƯỚC nó.
 * Không dùng `step` lưu trên dòng trả lời: số đó là email sắp gửi, không phải email khách đã đọc.
 * `acts` phải xếp theo happened_at tăng dần.
 */
export function stepStats(
  acts: StepAct[],
  steps: number[],
  opts: { from: string | null; to: string | null; keep?: (dealId: string) => boolean },
): StepRow[] {
  const want = new Set(steps);
  const inWindow = (iso: string) => {
    const d = vnDay(iso);
    return (!opts.from || d >= opts.from) && (!opts.to || d <= opts.to);
  };
  const byDeal = new Map<string, StepAct[]>();
  for (const a of acts) {
    if (opts.keep && !opts.keep(a.deal_id)) continue;
    const list = byDeal.get(a.deal_id);
    if (list) list.push(a);
    else byDeal.set(a.deal_id, [a]);
  }

  const rows = new Map<number, StepRow>(steps.map((s) => [s, { step: s, sent: 0, replied: 0, positive: 0, negative: 0 }]));
  for (const list of byDeal.values()) {
    const sends = list.filter((a) => a.channel === "email" && a.outcome === "done" && a.step != null && want.has(a.step));
    if (!sends.length) continue;
    // Khách "đã nhận" bước N trong khoảng: lần gửi đầu tiên của bước đó rơi vào khoảng.
    const received = new Set<number>();
    for (const s of steps) {
      const first = sends.find((a) => a.step === s);
      if (first && inWindow(first.happened_at)) received.add(s);
    }
    for (const s of received) rows.get(s)!.sent++;

    const creditFor = (at: string): number | null => {
      const t = Date.parse(at);
      let last: number | null = null;
      for (const a of sends) {
        if (Date.parse(a.happened_at) < t) last = a.step;
        else break;
      }
      return last != null && received.has(last) ? last : null;
    };

    const firstReply = list.find(isReply);
    if (firstReply) {
      const s = creditFor(firstReply.happened_at);
      if (s != null) {
        rows.get(s)!.replied++;
        if (list.some((a) => a.outcome === "positive")) rows.get(s)!.positive++;
      }
    }
    // Từ chối chỉ tính khi đó là phản hồi đầu tiên. Từ chối sau khi đã trả lời, báo giá... không do email tiếp cận.
    const firstNeg = list.find((a) => a.outcome === "negative");
    if (firstNeg && !(firstReply && Date.parse(firstReply.happened_at) <= Date.parse(firstNeg.happened_at))) {
      const s = creditFor(firstNeg.happened_at);
      if (s != null) rows.get(s)!.negative++;
    }
  }
  return steps.map((s) => rows.get(s)!);
}
