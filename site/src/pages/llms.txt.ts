// llms.txt: bản tóm tắt dạng văn bản cho trợ lý AI (https://llmstxt.org). Sinh từ cùng dữ liệu với website.
import type { APIRoute } from "astro";
import { SITE, STATS } from "../data/site";
import { CASES, SHOWREEL } from "../data/cases";

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `Trang tiếng Việt giới thiệu Epidemic Sound cho khách hàng tại Việt Nam. Trang chính thức: ${SITE.officialUrl}`,
    "",
    "## Trang",
    `- [Doanh nghiệp](${u("/doanh-nghiep/")}): nhạc cho thương hiệu, agency, đài truyền hình và OTT; chi phí tuỳ lượng nội dung sản xuất, liên hệ để được tư vấn.`,
    `- [Nhạc cho cửa hàng](${u("/nhac-cho-cua-hang/")}): nhạc nền có giấy phép cho cửa hàng, nhà hàng, khách sạn, phòng tập, spa; đang nhận đăng ký danh sách chờ qua email, đội ngũ tại Việt Nam liên hệ khi đủ số lượng.`,
    `- [Bảng giá](${u("/bang-gia/")}): giá các gói Creator, Pro, Pro Plus, Business, Business Plus, Enterprise theo epidemicsound.com.`,
    `- [Blog](${u("/blog/")}): bài viết về nhạc bản quyền, cấp phép, YouTube, dịch từ blog Epidemic Sound.`,
    `- [Video](${u("/video/")}): tính năng AI mới (Studio, Adapt, trợ lý AI, Voices), loạt phim Create it Anyway và chiến dịch I Made It Anyway.`,
    `- [Nhà sáng tạo](${u("/nha-sang-tao/")}): đăng ký trên epidemicsound.com.`,
    `- [Câu hỏi thường gặp](${u("/cau-hoi-thuong-gap/")}): bản quyền, claim.`,
    `- [Liên hệ](${u("/lien-he/")}): gửi email để được tư vấn gói cho doanh nghiệp.`,
    "",
    "## Số liệu",
    ...STATS.map((s) => `- ${s.value} ${s.label}`),
    "",
    "## Kết quả khách hàng (theo bài công bố trên epidemicsound.com)",
    ...CASES.map((c) => `- ${c.name} (${c.sector}): ${c.metric} ${c.text} Nguồn: ${c.url}`),
    "",
    "## Tham khảo",
    `- [${SHOWREEL.title}](${SHOWREEL.url})`,
    `- [Điều khoản chính thức](${SITE.legalUrl})`,
    `- [Chính sách bảo mật của Epidemic Sound](${SITE.privacyUrl})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
