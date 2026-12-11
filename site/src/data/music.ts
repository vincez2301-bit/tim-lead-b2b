// Danh sách nhạc theo chủ đề, lấy theo trang chủ epidemicsound.com (12/2026).
// Ảnh bìa là của Epidemic Sound. Link mở trang tương ứng trên epidemicsound.com; web này không phát nhạc.
import type { ImageMetadata } from "astro";
import quangCao from "../assets/img/playlists/quang-cao.jpg";
import vlog from "../assets/img/playlists/vlog.jpg";
import dienAnh from "../assets/img/playlists/dien-anh.jpg";
import duLich from "../assets/img/playlists/du-lich.jpg";
import doanhNghiep from "../assets/img/playlists/doanh-nghiep.jpg";
import theDuc from "../assets/img/playlists/the-duc.jpg";
import theThao from "../assets/img/playlists/the-thao.jpg";
import thienNhien from "../assets/img/playlists/thien-nhien.jpg";

const ES = "https://www.epidemicsound.com";
export const MUSIC_URL = `${ES}/music/`;

export interface Theme {
  name: string;
  href: string;
  img: ImageMetadata;
}

export const THEMES: Theme[] = [
  { name: "Quảng cáo, trailer", href: `${ES}/music/themes/ads-promos-trailers/`, img: quangCao },
  { name: "Vlog", href: `${ES}/music/themes/vlogs/`, img: vlog },
  { name: "Điện ảnh", href: `${ES}/music/themes/cinematic/`, img: dienAnh },
  { name: "Du lịch", href: `${ES}/music/themes/travel/`, img: duLich },
  { name: "Doanh nghiệp", href: `${ES}/music/themes/corporate/`, img: doanhNghiep },
  { name: "Thể dục, sức khoẻ", href: `${ES}/music/themes/workout-wellness/`, img: theDuc },
  { name: "Thể thao", href: `${ES}/music/themes/sports-actions/`, img: theThao },
  { name: "Thiên nhiên", href: `${ES}/music/themes/nature/`, img: thienNhien },
];
