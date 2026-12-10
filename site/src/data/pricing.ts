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
  "Gói nào cũng có 250.000 credit mỗi tháng để dùng công cụ AI: chỉnh tới 250 bài nhạc, tạo tới 5 giờ lồng tiếng, làm nhạc nền cho 50–100 video trong Studio. Hết credit có thể mua thêm.";

export const PERSONAL: Plan[] = [
  {
    name: "Creator",
    price: "9,99 USD",
    billed: "mỗi tháng, thanh toán 119,88 USD/năm",
    for: "Cho nhà sáng tạo cá nhân cần nhạc chất lượng cho video trên kênh của mình.",
    features: [
      "Tải không giới hạn nhạc và hiệu ứng âm thanh",
      "Dùng cho mạng xã hội, podcast và website",
      "Áp dụng cả nội dung tài trợ và bài chạy quảng cáo",
      "Kiếm tiền trên 1 kênh mỗi nền tảng",
      "Plugin cho phần mềm dựng, kết nối trợ lý AI",
    ],
    cta: "trial",
  },
  {
    name: "Pro",
    price: "16,99 USD",
    billed: "mỗi tháng, thanh toán 203,88 USD/năm",
    for: "Cho người chuyên nghiệp và freelancer làm video thương mại trên nền tảng số.",
    intro: "Toàn bộ quyền lợi gói Creator, thêm:",
    features: ["Dùng cho quảng cáo số", "Dùng cho dự án của khách hàng", "Kiếm tiền trên 3 kênh mỗi nền tảng"],
    cta: "trial",
  },
  {
    name: "Pro Plus",
    price: "39,99 USD",
    billed: "mỗi tháng, thanh toán 479,88 USD/năm",
    for: "Cho nhà sáng tạo quy mô lớn có ê-kíp, phát hành nội dung lên OTT như Netflix, Tubi.",
    intro: "Toàn bộ quyền lợi gói Pro, thêm:",
    features: ["Phát hành trên nền tảng OTT", "2 thành viên", "Hỗ trợ ưu tiên"],
    cta: "trial",
  },
];

export const BUSINESS: Plan[] = [
  {
    name: "Business",
    price: "30 USD",
    billed: "mỗi tháng, thanh toán 360 USD/năm",
    for: "Cho thương hiệu, freelancer, agency làm nội dung cho kênh riêng hoặc cho khách hàng, doanh thu dưới 10 triệu USD.",
    features: [
      "Tải không giới hạn nhạc và hiệu ứng âm thanh",
      "Dùng trên mạng xã hội, website và quảng cáo",
      "Dùng cho chiến dịch với KOL, KOC",
      "Dùng cho dự án của khách hàng",
      "Kết nối tới 3 kênh mỗi nền tảng",
      "2 thành viên, hỗ trợ ưu tiên",
    ],
    cta: "trial",
  },
  {
    name: "Business Plus",
    price: "Từ 100 USD",
    billed: "mỗi tháng, thanh toán từ 1.200 USD/năm",
    for: "Cho đội ngũ đang mở rộng, sản xuất nhiều nội dung, doanh thu tới 25 triệu USD.",
    intro: "Toàn bộ quyền lợi gói Business, thêm:",
    features: [
      "Dùng cho livestream và sự kiện trực tiếp",
      "Kết nối tới 10 kênh mỗi nền tảng",
      "Bảo vệ nội dung ở mức cao hơn",
      "Tới 10 thành viên",
      "Hỗ trợ ưu tiên và hướng dẫn ban đầu",
    ],
    cta: "consult",
  },
  {
    name: "Enterprise",
    price: "Báo giá riêng",
    billed: "theo lượng nội dung bạn sản xuất",
    for: "Cho thương hiệu, agency, đài truyền hình có quy trình phức tạp, phát hành toàn cầu, doanh thu trên 25 triệu USD.",
    features: [
      "Phát hành trên tất cả kênh, cho tất cả khách hàng",
      "Bảo vệ nội dung trên nhiều kênh và đường link",
      "Đăng nhập một lần (SSO) cho cả đội",
      "Tích hợp với công cụ và quy trình sẵn có",
      "Chuyên gia tuyển chọn nhạc và hỗ trợ",
      "Người phụ trách tài khoản riêng",
    ],
    cta: "consult",
  },
];
