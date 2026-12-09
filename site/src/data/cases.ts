// Câu chuyện khách hàng công khai trên epidemicsound.com/enterprise/success-stories (khách trên thế giới, không phải khách Việt Nam).
// Chép đúng số liệu trong bài gốc; sửa số thì đọc lại bài gốc ở `url`. Đối chiếu lần cuối: 12/2026.
export interface Case {
  id: string;
  name: string;
  sector: string;
  metric: string;
  text: string;
  url: string;
  /** Trích dẫn dịch từ bài gốc (ghi rõ là bản dịch). */
  quote?: string;
}

const BASE = "https://www.epidemicsound.com/enterprise/";

export const CASES: Case[] = [
  {
    id: "img-singapore",
    name: "IMG Singapore",
    sector: "Sản xuất nội dung thể thao, Singapore",
    metric: "20+ giờ",
    text: "tiết kiệm cho mỗi chương trình phát sóng, vì không còn phải làm cue sheet.",
    url: `${BASE}img-singapore/`,
    quote: "“Với Epidemic Sound, chúng tôi tiết kiệm hơn 20 giờ làm cue sheet cho mỗi chương trình. Thời gian đó được dành lại để làm ra những câu chuyện hay.” (Dịch từ bài gốc)",
  },
  {
    id: "premier-league",
    name: "Premier League",
    sector: "Giải bóng đá Ngoại hạng Anh",
    metric: "Gấp 1,5 lần",
    text: "hiệu quả của video dùng bài PRESSURE! trong kho Epidemic Sound so với nội dung thường của giải, mùa World Cup 2026.",
    url: `${BASE}premier-league/`,
  },
  {
    id: "eternal-group",
    name: "Eternal Group",
    sector: "Thời trang, Hàn Quốc",
    metric: "Gấp đôi",
    text: "số video đăng mỗi tuần, từ 1-2 lên 3 reels trở lên, kèm nhạc riêng cho cửa hàng.",
    url: `${BASE}eternal-group/`,
  },
  {
    id: "rare-beauty",
    name: "Rare Beauty",
    sector: "Mỹ phẩm, Mỹ",
    metric: "Dưới 7 phút",
    text: "để chọn mỗi bản nhạc, thay vì hàng giờ như trước.",
    url: `${BASE}rare-beauty/`,
  },
  {
    id: "attn",
    name: "ATTN:",
    sector: "Truyền thông số, Mỹ",
    metric: "150 giờ",
    text: "làm cue sheet tiết kiệm được mỗi năm (ước tính của ATTN:).",
    url: `${BASE}attn/`,
  },
  {
    id: "atp-media",
    name: "ATP Media",
    sector: "Truyền hình quần vợt ATP Tour",
    metric: "60+ giờ",
    text: "tiết kiệm mỗi năm, khoảng 1 giờ cho mỗi sản phẩm phát sóng.",
    url: `${BASE}atp-media/`,
  },
  {
    id: "fabfitfun",
    name: "FabFitFun",
    sector: "Thương hiệu lifestyle, Mỹ",
    metric: "Nhanh 2-3 lần",
    text: "ở khâu hậu kỳ video.",
    url: `${BASE}fabfitfun/`,
  },
];

export function getCase(id: string): Case {
  const c = CASES.find((x) => x.id === id);
  if (!c) throw new Error(`Không có case "${id}" trong src/data/cases.ts`);
  return c;
}

export const SHOWREEL = {
  id: "6l2i-smogWU",
  title: "Epidemic Sound | Brand Showreel 2026",
  url: "https://www.youtube.com/watch?v=6l2i-smogWU",
};
