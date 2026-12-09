// Video trên kênh YouTube chính thức của Epidemic Sound (@EpidemicSound). Tiêu đề dịch sang tiếng Việt; video tiếng Anh.
export interface Video {
  id: string;
  title: string;
  who?: string;
  duration: string;
}

export const CHANNEL_URL = "https://www.youtube.com/@EpidemicSound";

/** Tính năng AI mới (playlist "AI Tools & Workflows", "Product News and Updates"). */
export const AI_VIDEOS: Video[] = [
  { id: "P7xxYH0tfC0", title: "Studio: từ video ra bản nháp nhạc nền hoàn chỉnh", duration: "0:42" },
  { id: "TgXax1E057o", title: "Adapt: đổi tâm trạng, thể loại của bài nhạc bằng AI", duration: "0:42" },
  { id: "acJzqU0u5xw", title: "Trợ lý AI: hỏi để tìm nhạc nhanh hơn", duration: "1:15" },
  { id: "mQZPr9kbReU", title: "Voices: lồng tiếng cho video bằng AI", duration: "1:59" },
  { id: "AF13HzDotOU", title: "Chỉnh âm thanh nhanh hơn với công cụ AI", duration: "6:13" },
  { id: "Ue2ec2rMmxM", title: "Làm hiệu ứng âm thanh bằng AI cho video", duration: "7:35" },
];

/** Chiến dịch "I Made It Anyway" 2026: nhà sáng tạo nhìn lại một năm làm nghề. Trên Instagram là hashtag #imadeitanyway. */
export const MADE_IT_URL = "https://www.youtube.com/playlist?list=PLcwspQOjK1pI";
export const MADE_IT_IG_URL = "https://www.instagram.com/explore/tags/imadeitanyway/";
export const MADE_IT: Video[] = [
  { id: "zkMw0hJ6ulM", title: "Một năm, mỗi tháng một thử thách", duration: "2:56" },
  { id: "Qyw9qtCK4SM", who: "Visions by Oscar", title: "Có đáng không?", duration: "4:46" },
  { id: "EUVE5vO6UlA", title: "Những khoảnh khắc có ý nghĩa nhất", duration: "2:07" },
  { id: "TcCJABbNNOg", title: "Một năm làm phim tài liệu trong 1 phút", duration: "1:01" },
  { id: "vHtwMrU37Tc", who: "Terry Shiu", title: "Vì sao mình sáng tạo?", duration: "5:07" },
  { id: "-YKEnVgUpqA", who: "Teo Crawford", title: "Năm thứ 10 làm video", duration: "6:35" },
];

/** Loạt phim "Create it Anyway": nhà sáng tạo kể chuyện làm nghề. */
export const CREATE_ANYWAY_URL = "https://www.youtube.com/playlist?list=PLzZ9tKmYSRdqYNnhroALg6UVcYAJA9T7X";
export const CREATE_ANYWAY: Video[] = [
  { id: "9Td0pBHFPSc", who: "Bupe Kyakilika", title: "Cầu toàn", duration: "4:17" },
  { id: "waO7Z9M5oRE", who: "Ronnie Forslund", title: "Vượt qua trở ngại bất ngờ", duration: "3:34" },
  { id: "pNX4QORgTEk", who: "Jordan Jaiyeola", title: "Khi tay nghề chưa theo kịp ý tưởng", duration: "5:30" },
  { id: "lnRo7r0yAdA", who: "Kariza Santos", title: "Quá trình sáng tạo", duration: "4:59" },
  { id: "sLIqYux-7EA", who: "Mamadou Yattassaye", title: "Muốn được biết đến nhưng ngại xuất hiện", duration: "4:49" },
  { id: "yHw4krkUdjk", who: "See Min Ng", title: "Tìm chất riêng", duration: "4:00" },
  { id: "l8qJUStTE3Q", who: "Sonya Akulshina", title: "Tìm đường quay lại", duration: "4:28" },
  { id: "pE75vfaFwvI", who: "@takemorephotos", title: "Chia sẻ từ cộng đồng", duration: "6:57" },
];
