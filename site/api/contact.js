// Vercel Function: nhận form liên hệ và gửi email qua Resend (https://resend.com/docs/api-reference/emails/send-email).
// Biến môi trường (đặt trên Vercel, không ghi vào repo):
//   RESEND_API_KEY   khoá API Resend
//   CONTACT_TO       hộp thư nhận yêu cầu (nhiều địa chỉ: cách nhau bằng dấu phẩy)
//   CONTACT_FROM     người gửi đã xác minh trên Resend, ví dụ "Website <no-reply@ten-mien.vn>"
//   CONTACT_DRY_RUN  =1 để thử: không gửi email, chỉ ghi log

const SEGMENTS = {
  "dai-truyen-hinh": "Đài truyền hình, nền tảng OTT",
  agency: "Agency, công ty sản xuất",
  "thuong-hieu": "Thương hiệu, doanh nghiệp",
  mcn: "MCN, nhà sáng tạo nội dung",
  "to-chuc-cong": "Cơ quan nhà nước, trường học, tổ chức phi lợi nhuận",
  khac: "Khác",
};

const KINDS = { "tu-van": "Tư vấn, báo giá", "thu-nhac": "Thử nhạc trên video" };
const VIDEO_MAX = 500;
const LIMITS = { name: 120, email: 200, company: 200, role: 120, phone: 30, segment: 40, message: 3000 };
const EMAIL_RE = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;
const MIN_FILL_MS = 3000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

/** Giới hạn số lần gửi theo IP, trong bộ nhớ của từng phiên bản function (đủ để chặn gửi dồn dập). */
const hits = new Map();
export function rateLimited(ip, now = Date.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const oneLine = (s) => s.replace(/[\r\n\t]+/g, " ").trim();

async function readFields(request) {
  const type = request.headers.get("content-type") ?? "";
  let raw = {};
  if (type.includes("application/json")) {
    raw = await request.json();
  } else {
    const form = await request.formData();
    raw = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string"));
  }
  const get = (k) => (typeof raw[k] === "string" ? raw[k].trim() : "");
  return {
    name: oneLine(get("name")),
    email: oneLine(get("email")),
    company: oneLine(get("company")),
    role: oneLine(get("role")),
    phone: oneLine(get("phone")),
    segment: oneLine(get("segment")),
    kind: oneLine(get("kind")),
    video: oneLine(get("video")),
    message: get("message").replace(/\r\n/g, "\n"),
    consent: get("consent"),
    website: get("website"),
    t: get("t"),
  };
}

/** Trả về thông báo lỗi (tiếng Việt) hoặc null nếu hợp lệ. */
/** Link video chỉ nhận http(s); không bao giờ tải link này phía máy chủ, chỉ chép vào email. */
export function videoError(video) {
  if (video.length > VIDEO_MAX || /\s/.test(video)) return "Link video chưa đúng.";
  try {
    const u = new URL(video);
    if (u.protocol !== "https:" && u.protocol !== "http:") return "Link video phải bắt đầu bằng https://";
  } catch {
    return "Link video chưa đúng.";
  }
  return null;
}

export function validate(f) {
  const kind = f.kind || "tu-van";
  const video = f.video || "";
  if (!(kind in KINDS)) return "Vui lòng chọn bạn cần gì.";
  const trial = kind === "thu-nhac";
  if (!f.name || !f.email || !f.company || !f.role || !f.segment || (!trial && !f.message)) {
    return "Vui lòng điền đủ các mục bắt buộc (có dấu *).";
  }
  if (trial && !video) return "Vui lòng dán link video cần thử nhạc.";
  if (video) {
    const err = videoError(video);
    if (err) return err;
  }
  if (!(f.segment in SEGMENTS)) return "Vui lòng chọn nhóm khách hàng.";
  if (!EMAIL_RE.test(f.email)) return "Email chưa đúng định dạng.";
  for (const [k, max] of Object.entries(LIMITS)) {
    if (f[k].length > max) return "Nội dung quá dài, vui lòng rút gọn.";
  }
  if (f.phone && !/^[0-9+().\s-]{6,30}$/.test(f.phone)) return "Số điện thoại chưa đúng định dạng.";
  if (f.consent !== "yes") return "Vui lòng đồng ý với chính sách bảo mật để gửi yêu cầu.";
  return null;
}

/** Bot: điền ô ẩn, hoặc gửi quá nhanh sau khi mở trang. */
export function looksLikeBot(f, now = Date.now()) {
  if (f.website) return true;
  const t = Number(f.t);
  return Number.isFinite(t) && t > 0 && now - t < MIN_FILL_MS;
}

export function buildEmail(f, meta) {
  const segment = SEGMENTS[f.segment] ?? (f.segment || "Chưa chọn");
  const who = f.company ? `${f.company} (${f.name})` : f.name;
  const trial = f.kind === "thu-nhac";
  const rows = [
    ["Cần", KINDS[f.kind] ?? KINDS["tu-van"]],
    ["Họ tên", f.name],
    ["Email", f.email],
    ["Công ty / kênh", f.company],
    ["Chức vụ", f.role],
    ["Số điện thoại", f.phone],
    ["Nhóm khách", segment],
    ...(f.video ? [["Link video", f.video]] : []),
  ];
  const text = [
    ...rows.map(([k, v]) => `${k}: ${v || "-"}`),
    "",
    "Nhu cầu:",
    f.message || "-",
    "",
    `Gửi lúc: ${meta.time} · Đồng ý chính sách bảo mật: có`,
  ].join("\n");
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#666;vertical-align:top">${k}</td><td><strong>${escapeHtml(v || "-")}</strong></td></tr>`,
    )
    .join("")}</table>
<p style="font-family:Arial,sans-serif;font-size:14px;color:#666">Nhu cầu:</p>
<p style="font-family:Arial,sans-serif;font-size:15px;white-space:pre-wrap">${escapeHtml(f.message || "-")}</p>
<p style="font-family:Arial,sans-serif;font-size:12px;color:#999">Gửi lúc: ${escapeHtml(meta.time)} · Đồng ý chính sách bảo mật: có</p>`;
  return {
    subject: oneLine(`[Website] ${trial ? "Thử nhạc" : "Yêu cầu tư vấn"}: ${who} · ${segment}`).slice(0, 200),
    text,
    html,
  };
}

function respond(request, status, body) {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  if (wantsJson) {
    return new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
    });
  }
  // Trình duyệt không chạy JavaScript: chuyển tới trang cảm ơn, hoặc trang lỗi đơn giản.
  if (body.ok) return new Response(null, { status: 303, headers: { location: "/lien-he/da-gui/" } });
  const page = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chưa gửi được</title><h1>Chưa gửi được yêu cầu</h1><p>${escapeHtml(body.error ?? "")}</p><p><a href="/lien-he/">Quay lại trang liên hệ</a></p></html>`;
  return new Response(page, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

export async function POST(request) {
  const env = process.env;

  // Chỉ nhận form gửi từ chính website.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      /* origin lạ */
    }
    if (originHost !== host) return respond(request, 403, { ok: false, error: "Yêu cầu không hợp lệ." });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "?";
  if (rateLimited(ip)) {
    return respond(request, 429, { ok: false, error: "Bạn gửi quá nhiều lần. Vui lòng thử lại sau ít phút." });
  }

  let fields;
  try {
    fields = await readFields(request);
  } catch {
    return respond(request, 400, { ok: false, error: "Dữ liệu gửi lên không đọc được." });
  }

  // Bot: trả về như thành công để không lộ cách chặn.
  if (looksLikeBot(fields)) return respond(request, 200, { ok: true });

  const error = validate(fields);
  if (error) return respond(request, 400, { ok: false, error });

  const time = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  const mail = buildEmail(fields, { time });

  if (env.CONTACT_DRY_RUN === "1") {
    console.log("[contact] dry run:", mail.subject);
    return respond(request, 200, { ok: true });
  }

  const to = (env.CONTACT_TO ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!env.RESEND_API_KEY || to.length === 0) {
    console.error("[contact] thiếu RESEND_API_KEY hoặc CONTACT_TO");
    return respond(request, 500, {
      ok: false,
      error: "Form tạm thời chưa hoạt động. Vui lòng liên hệ qua email hoặc Zalo.",
    });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.CONTACT_FROM || "Epidemic Sound VN Website <onboarding@resend.dev>",
        to,
        reply_to: fields.email,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error("[contact] Resend lỗi", res.status, (await res.text()).slice(0, 300));
      return respond(request, 502, { ok: false, error: "Chưa gửi được. Vui lòng thử lại sau ít phút." });
    }
  } catch (e) {
    console.error("[contact] không gọi được Resend", e?.name);
    return respond(request, 502, { ok: false, error: "Chưa gửi được. Vui lòng thử lại sau ít phút." });
  }

  return respond(request, 200, { ok: true });
}
