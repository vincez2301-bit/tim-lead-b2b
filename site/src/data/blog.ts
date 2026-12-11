// Chủ đề blog (slug dùng trong URL /blog/chu-de/<slug>/).
export const TOPICS = {
  "ban-quyen": "Bản quyền và cấp phép",
  "doanh-nghiep": "Doanh nghiệp",
  "kiem-tien": "Kiếm tiền",
  youtube: "YouTube",
  marketing: "Marketing",
} as const;
export type Topic = keyof typeof TOPICS;
export const PER_PAGE = 12;
export const TOPIC_SLUGS = Object.keys(TOPICS) as [Topic, ...Topic[]];

/** Phút đọc ước tính (khoảng 220 từ/phút). */
export const readingMinutes = (body = "") => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

export const fmtDateVi = (d: Date) =>
  d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });
