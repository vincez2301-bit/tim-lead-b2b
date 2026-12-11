// Cấu hình chung. Email, Zalo, link đăng ký đặt bằng biến môi trường (xem site/README.md), không ghi vào repo.
const env = import.meta.env;

const zaloDigits = String(env.PUBLIC_ZALO ?? "").replace(/\D/g, "");

export const SITE = {
  name: "Epidemic Sound Việt Nam",
  shortName: "Epidemic Sound",
  description:
    "Nhạc và hiệu ứng âm thanh bản quyền cho doanh nghiệp, đài truyền hình, agency và nhà sáng tạo tại Việt Nam. Một giấy phép dùng cho tất cả các kênh, không phát sinh phí tác quyền.",
  contactEmail: String(env.PUBLIC_CONTACT_EMAIL || "viet@epidemicsound.com.sg"),
  zaloUrl: zaloDigits ? `https://zalo.me/${zaloDigits}` : "",
  creatorUrl: String(env.PUBLIC_CREATOR_URL || "https://www.epidemicsound.com/pricing/"),
  officialUrl: "https://www.epidemicsound.com/",
  legalUrl: "https://www.epidemicsound.com/policy/v2/legal/",
  privacyUrl: "https://www.epidemicsound.com/policy/v2/privacy-policy/",
  businessUrl: "https://www.epidemicsound.com/business/",
};

export const NAV = [
  { href: "/doanh-nghiep/", label: "Doanh nghiệp" },
  { href: "/nha-sang-tao/", label: "Nhà sáng tạo" },
  { href: "/nhac-cho-cua-hang/", label: "Cửa hàng" },
  { href: "/bang-gia/", label: "Bảng giá" },
  { href: "/blog/", label: "Blog" },
  { href: "/video/", label: "Video" },
  { href: "/cau-hoi-thuong-gap/", label: "Câu hỏi thường gặp" },
];

/** Số liệu công khai trên epidemicsound.com (kiểm tra lại trước mỗi lần cập nhật nội dung). */
export const STATS = [
  { value: "55.000+", label: "bản nhạc, Epidemic Sound sở hữu 100% bản quyền" },
  { value: "250.000+", label: "hiệu ứng âm thanh" },
  { value: "390+", label: "thể loại nhạc" },
  { value: "2,5 tỷ", label: "lượt nghe mỗi ngày trên YouTube" },
];
