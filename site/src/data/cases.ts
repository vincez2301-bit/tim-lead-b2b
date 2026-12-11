// Câu chuyện khách hàng công khai trên epidemicsound.com/enterprise/success-stories (khách trên thế giới, không phải khách Việt Nam).
// Chép đúng số liệu trong bài gốc; sửa số thì đọc lại bài gốc ở `url`. Đối chiếu lần cuối: 12/2026.
// Ảnh: src/assets/img/cases/<id>.jpg, cắt 16:9 từ ảnh trong bài gốc (ảnh bìa video, hoặc ảnh đầu bài khi bài không có video).
// Premier League, Rare Beauty: chưa có ảnh (video trong bài là bản nhạc / video dọc), nên không đưa lên khối có ảnh.
export interface Case {
  id: string;
  name: string;
  sector: string;
  metric: string;
  text: string;
  url: string;
  /** Trích dẫn dịch từ bài gốc (ghi rõ là bản dịch). */
  quote?: string;
  /** Video YouTube nhúng trong bài gốc (nội dung của chính khách hàng). Không có thì chỉ hiện ảnh. */
  video?: string;
}

const BASE = "https://www.epidemicsound.com/enterprise/";

export const CASES: Case[] = [
  {
    id: "img-singapore",
    name: "IMG Singapore",
    sector: "Sản xuất nội dung thể thao, Singapore",
    metric: "20+ giờ",
    text: "tiết kiệm mỗi chương trình vì không cần cue sheet.",
    url: `${BASE}img-singapore/`,
    quote: "“Với Epidemic Sound, chúng tôi tiết kiệm hơn 20 giờ làm cue sheet cho mỗi chương trình. Thời gian đó được dành lại để làm ra những câu chuyện hay.” (Dịch từ bài gốc)",
  },
  {
    id: "premier-league",
    name: "Premier League",
    sector: "Giải bóng đá Ngoại hạng Anh",
    metric: "Gấp 1,5 lần",
    text: "hiệu quả của video thường, khi dùng bài PRESSURE!",
    url: `${BASE}premier-league/`,
  },
  {
    id: "eternal-group",
    name: "Eternal Group",
    sector: "Thời trang, Hàn Quốc",
    metric: "Gấp đôi",
    text: "lượng Reels đăng mỗi tuần.",
    url: `${BASE}eternal-group/`,
    video: "FLZthrHOIF8",
  },
  {
    id: "rare-beauty",
    name: "Rare Beauty",
    sector: "Mỹ phẩm, Mỹ",
    metric: "Dưới 7 phút",
    text: "để chọn mỗi bản nhạc.",
    url: `${BASE}rare-beauty/`,
  },
  {
    id: "attn",
    name: "ATTN:",
    sector: "Truyền thông số, Mỹ",
    metric: "150 giờ",
    text: "tiết kiệm mỗi năm vì không phải làm cue sheet (ước tính).",
    url: `${BASE}attn/`,
    video: "1CP_zMa1d9E",
  },
  {
    id: "atp-media",
    name: "ATP Media",
    sector: "Truyền hình quần vợt ATP Tour",
    metric: "60+ giờ",
    text: "tiết kiệm mỗi năm, khoảng 1 giờ cho mỗi sản phẩm phát sóng.",
    url: `${BASE}atp-media/`,
    video: "sd1MvTL1qog",
  },
  {
    id: "fabfitfun",
    name: "FabFitFun",
    sector: "Thương hiệu lifestyle, Mỹ",
    metric: "Nhanh 2-3 lần",
    text: "trong khâu hậu kỳ video.",
    url: `${BASE}fabfitfun/`,
    video: "Idg4hk3atO8",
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
