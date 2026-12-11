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
  "Tất cả các gói đều có 250.000 credit mỗi tháng để dùng công cụ AI, đủ để chỉnh tối đa 250 bài nhạc, tạo 5 giờ lồng tiếng hoặc làm nhạc nền cho 50-100 video trong Studio. Dùng hết thì có thể mua thêm.";

export const PERSONAL: Plan[] = [
  {
    name: "Creator",
    price: "9,99 USD",
    billed: "mỗi tháng, trả theo năm 119,88 USD",
    for: "Cho nhà sáng tạo cá nhân cần nhạc chất lượng cho video trên kênh của mình.",
    features: [
      "Tải không giới hạn nhạc và hiệu ứng âm thanh",
      "Dùng cho mạng xã hội, podcast và website",
      "Dùng được cho nội dung tài trợ và bài chạy quảng cáo",
      "Kiếm tiền trên 1 kênh mỗi nền tảng",
      "Plugin cho phần mềm dựng phim, tích hợp trợ lý AI",
    ],
    cta: "trial",
  },
  {
    name: "Pro",
    price: "16,99 USD",
    billed: "mỗi tháng, trả theo năm 203,88 USD",
    for: "Cho người chuyên nghiệp và freelancer nhận làm video thương mại trên các nền tảng số.",
    intro: "Có đủ quyền lợi gói Creator, thêm:",
    features: ["Dùng cho quảng cáo số", "Dùng cho dự án của khách hàng", "Kiếm tiền trên 3 kênh mỗi nền tảng"],
    cta: "trial",
  },
  {
    name: "Pro Plus",
    price: "39,99 USD",
    billed: "mỗi tháng, trả theo năm 479,88 USD",
    for: "Cho nhà sáng tạo có ê-kíp riêng, phát hành nội dung lên các nền tảng OTT như Netflix, Tubi.",
    intro: "Có đủ quyền lợi gói Pro, thêm:",
    features: ["Phát hành trên nền tảng OTT", "2 tài khoản thành viên", "Hỗ trợ ưu tiên"],
    cta: "trial",
  },
];

export const BUSINESS: Plan[] = [
  {
    name: "Business",
    price: "30 USD",
    billed: "mỗi tháng, trả theo năm 360 USD",
    for: "Cho thương hiệu, agency và freelancer làm nội dung cho kênh riêng hoặc cho khách hàng, doanh thu dưới 10 triệu USD.",
    features: [
      "Tải không giới hạn nhạc và hiệu ứng âm thanh",
      "Dùng trên mạng xã hội, website và quảng cáo",
      "Dùng cho chiến dịch với KOL, KOC",
      "Dùng cho dự án của khách hàng",
      "Kết nối tới 3 kênh mỗi nền tảng",
      "2 tài khoản thành viên, hỗ trợ ưu tiên",
    ],
    cta: "trial",
  },
  {
    name: "Business Plus",
    price: "Từ 100 USD",
    billed: "mỗi tháng, trả theo năm từ 1.200 USD",
    for: "Cho doanh nghiệp đang phát triển, sản xuất nhiều nội dung, doanh thu đến 25 triệu USD.",
    intro: "Có đủ quyền lợi gói Business, thêm:",
    features: [
      "Dùng cho livestream và sự kiện trực tiếp",
      "Kết nối tới 10 kênh mỗi nền tảng",
      "Bảo vệ bản quyền tốt hơn",
      "Tối đa 10 thành viên",
      "Hỗ trợ ưu tiên và hướng dẫn sử dụng",
    ],
    cta: "consult",
  },
  {
    name: "Enterprise",
    price: "Báo giá riêng",
    billed: "theo lượng nội dung bạn sản xuất",
    for: "Cho thương hiệu, agency, đài truyền hình quy mô lớn, phát hành nội dung toàn cầu, doanh thu trên 25 triệu USD.",
    features: [
      "Dùng trên tất cả kênh, cho tất cả khách hàng",
      "Bảo vệ bản quyền trên nhiều kênh, đường link",
      "Đăng nhập một lần (SSO) cho cả đội",
      "Tích hợp vào công cụ, quy trình đang dùng",
      "Chuyên gia chọn nhạc, hỗ trợ riêng",
      "Người phụ trách tài khoản riêng",
    ],
    cta: "consult",
  },
];
