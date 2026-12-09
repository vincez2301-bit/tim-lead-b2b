// Bảng giá theo trang chính epidemicsound.com/pricing (giá USD, thanh toán theo năm).
// Cập nhật: sửa tệp này và ngày bên dưới. Giá theo khu vực có thể khác; giá chính xác hiện khi đăng ký.
export const PRICING_UPDATED = "09/12/2026";
export const PRICING_SOURCE = "https://www.epidemicsound.com/pricing/";

export interface Plan {
  name: string;
  price: string;
  billed: string;
  for: string;
  intro?: string;
  features: string[];
  /** "trial": dùng thử trên epidemicsound.com; "consult": đội ngũ Việt Nam tư vấn. */
  cta: "trial" | "consult";
}

export const CREDITS =
  "Mỗi gói có 250.000 credit mỗi tháng cho công cụ AI: tới 250 bản chỉnh bài, 5 giờ lồng tiếng, nhạc nền cho 50–100 video trong Studio. Mua thêm khi cần.";

export const PERSONAL: Plan[] = [
  {
    name: "Creator",
    price: "9,99 USD",
    billed: "mỗi tháng, thanh toán 119,88 USD/năm",
    for: "Nhà sáng tạo cá nhân làm video cho kênh của mình.",
    features: [
      "Tải không giới hạn nhạc và hiệu ứng âm thanh",
      "Dùng cho mạng xã hội, podcast, website",
      "Gồm nội dung tài trợ và chạy quảng cáo (boost)",
      "Kiếm tiền trên 1 kênh mỗi nền tảng",
      "Plugin cho phần mềm dựng và trợ lý AI",
    ],
    cta: "trial",
  },
  {
    name: "Pro",
    price: "16,99 USD",
    billed: "mỗi tháng, thanh toán 203,88 USD/năm",
    for: "Người làm nghề, freelancer làm video thương mại.",
    intro: "Mọi thứ của Creator, thêm:",
    features: ["Dùng cho quảng cáo số", "Làm video cho khách hàng", "Kiếm tiền trên 3 kênh mỗi nền tảng"],
    cta: "trial",
  },
  {
    name: "Pro Plus",
    price: "39,99 USD",
    billed: "mỗi tháng, thanh toán 479,88 USD/năm",
    for: "Nhà sáng tạo lớn có đội nhóm, phát hành lên OTT.",
    intro: "Mọi thứ của Pro, thêm:",
    features: ["Phát hành lên OTT (Netflix, Tubi…)", "2 thành viên", "Hỗ trợ ưu tiên"],
    cta: "trial",
  },
];

export const BUSINESS: Plan[] = [
  {
    name: "Business",
    price: "30 USD",
    billed: "mỗi tháng, thanh toán 360 USD/năm",
    for: "Thương hiệu, freelancer, agency doanh thu dưới 10 triệu USD.",
    features: [
      "Tải không giới hạn nhạc và hiệu ứng âm thanh",
      "Dùng mọi nơi: mạng xã hội, website, quảng cáo",
      "Dùng cho nội dung KOL, KOC",
      "Làm video cho khách hàng",
      "Kết nối tới 3 kênh mỗi nền tảng",
      "2 thành viên, hỗ trợ ưu tiên",
    ],
    cta: "trial",
  },
  {
    name: "Business Plus",
    price: "Từ 100 USD",
    billed: "mỗi tháng, thanh toán từ 1.200 USD/năm",
    for: "Đội nhóm sản xuất nhiều nội dung, doanh thu tới 25 triệu USD.",
    intro: "Mọi thứ của Business, thêm:",
    features: [
      "Streaming và sự kiện trực tiếp",
      "Kết nối tới 10 kênh mỗi nền tảng",
      "Mức bảo vệ bản quyền cao hơn",
      "Tới 10 thành viên",
      "Hỗ trợ ưu tiên, hướng dẫn ban đầu cho đội",
    ],
    cta: "consult",
  },
  {
    name: "Enterprise",
    price: "Báo giá riêng",
    billed: "theo lượng nội dung bạn sản xuất",
    for: "Thương hiệu, agency, đài truyền hình phát hành rộng, doanh thu trên 25 triệu USD.",
    features: [
      "Phát hành mọi nơi, mọi kênh, mọi khách hàng",
      "Bảo vệ bản quyền cho nhiều kênh và đường link",
      "Đăng nhập một lần (SSO) cho cả đội",
      "Tích hợp công cụ và quy trình",
      "Chuyên gia tuyển chọn nhạc",
      "Người phụ trách tài khoản riêng",
    ],
    cta: "consult",
  },
];
