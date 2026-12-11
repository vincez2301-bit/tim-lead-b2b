// Dữ liệu có cấu trúc (schema.org) để công cụ tìm kiếm và trợ lý AI đọc đúng thông tin.
// Nhà cung cấp dịch vụ luôn trỏ về epidemicsound.com, không coi website này là trang chính thức.
import { SITE } from "../data/site";

export const ES_ORG = { "@type": "Organization", name: "Epidemic Sound", url: SITE.officialUrl };

/** Chuỗi JSON an toàn để đặt trong thẻ script (không thể đóng thẻ sớm). */
export const ldJson = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
