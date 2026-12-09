// Chạy: npm test (node --test). Kiểm tra hàm xử lý form, không gửi email thật.
import { test } from "node:test";
import assert from "node:assert/strict";
import { POST, validate, looksLikeBot, buildEmail } from "../api/contact.js";

const ok = {
  name: "Nguyễn Văn A",
  email: "a@example.com",
  company: "Công ty Thử",
  role: "Giám đốc",
  phone: "",
  segment: "agency",
  message: "Cần nhạc cho 3 kênh <b>YouTube</b>.",
  consent: "yes",
  website: "",
  t: "",
};

const post = (fields, headers = {}) =>
  POST(
    new Request("https://site.test/api/contact", {
      method: "POST",
      headers: { accept: "application/json", host: "site.test", ...headers },
      body: new URLSearchParams(fields),
    }),
  );

test("validate: hợp lệ và các lỗi thường gặp", () => {
  assert.equal(validate(ok), null);
  assert.match(validate({ ...ok, email: "sai" }), /Email/);
  assert.match(validate({ ...ok, company: "" }), /bắt buộc/);
  assert.match(validate({ ...ok, segment: "la" }), /nhóm/);
  assert.match(validate({ ...ok, consent: "" }), /chính sách/);
  assert.match(validate({ ...ok, message: "x".repeat(3001) }), /quá dài/);
});

test("looksLikeBot: ô bẫy và gửi quá nhanh", () => {
  assert.equal(looksLikeBot(ok), false);
  assert.equal(looksLikeBot({ ...ok, website: "x" }), true);
  assert.equal(looksLikeBot({ ...ok, t: String(Date.now() - 1000) }), true);
  assert.equal(looksLikeBot({ ...ok, t: String(Date.now() - 10000) }), false);
});

test("buildEmail: thoát HTML, tiêu đề một dòng", () => {
  const m = buildEmail({ ...ok, company: "A\nB" }, { time: "now" });
  assert.ok(!m.html.includes("<b>YouTube</b>"));
  assert.ok(m.html.includes("&lt;b&gt;"));
  assert.ok(!m.subject.includes("\n"));
});

test("POST: chặn origin lạ, dry run trả ok, form không JS được chuyển trang", async () => {
  process.env.CONTACT_DRY_RUN = "1";
  const bad = await post(ok, { origin: "https://spam.example", "x-forwarded-for": "1.1.1.1" });
  assert.equal(bad.status, 403);
  const good = await post(ok, { origin: "https://site.test", "x-forwarded-for": "1.1.1.2" });
  assert.deepEqual(await good.json(), { ok: true });
  const html = await POST(
    new Request("https://site.test/api/contact", {
      method: "POST",
      headers: { host: "site.test", "x-forwarded-for": "1.1.1.3" },
      body: new URLSearchParams(ok),
    }),
  );
  assert.equal(html.status, 303);
  assert.equal(html.headers.get("location"), "/lien-he/da-gui/");
});

test("POST: thiếu cấu hình Resend báo lỗi 500", async () => {
  delete process.env.CONTACT_DRY_RUN;
  delete process.env.RESEND_API_KEY;
  const res = await post(ok, { "x-forwarded-for": "1.1.1.4" });
  assert.equal(res.status, 500);
});

test("thử nhạc: cần link http(s), không cần mô tả", () => {
  const trial = { ...ok, kind: "thu-nhac", message: "", video: "https://www.youtube.com/watch?v=abc" };
  assert.equal(validate(trial), null);
  assert.match(validate({ ...trial, video: "" }), /link video/);
  assert.match(validate({ ...trial, video: "javascript:alert(1)" }), /https/);
  assert.match(validate({ ...trial, video: "https://a.vn/" + "x".repeat(600) }), /Link video/);
  assert.match(validate({ ...trial, video: "https://a.vn/a b" }), /Link video/);
  assert.match(validate({ ...ok, kind: "la" }), /cần gì/);
  assert.match(validate({ ...ok, message: "" }), /bắt buộc/);
  const m = buildEmail(trial, { time: "now" });
  assert.match(m.subject, /Thử nhạc/);
  assert.ok(m.text.includes("Link video: https://www.youtube.com/watch?v=abc"));
});
