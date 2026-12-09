// Danh sách nhạc theo chủ đề và nghệ sĩ, lấy theo trang chủ epidemicsound.com (12/2026).
// Ảnh bìa, ảnh nghệ sĩ là của Epidemic Sound. Link mở trang tương ứng trên epidemicsound.com; web này không phát nhạc.
import type { ImageMetadata } from "astro";
import quangCao from "../assets/img/playlists/quang-cao.jpg";
import vlog from "../assets/img/playlists/vlog.jpg";
import dienAnh from "../assets/img/playlists/dien-anh.jpg";
import duLich from "../assets/img/playlists/du-lich.jpg";
import doanhNghiep from "../assets/img/playlists/doanh-nghiep.jpg";
import theDuc from "../assets/img/playlists/the-duc.jpg";
import theThao from "../assets/img/playlists/the-thao.jpg";
import thienNhien from "../assets/img/playlists/thien-nhien.jpg";
import adelyn from "../assets/img/artists/adelyn-paik.webp";
import sarah from "../assets/img/artists/sarah-the-illstrumentalist.webp";
import christoffer from "../assets/img/artists/christoffer-moe-ditlevsen.webp";
import kingSis from "../assets/img/artists/king-sis.webp";
import ooyy from "../assets/img/artists/ooyy.webp";
import katori from "../assets/img/artists/katori-walker.webp";

const ES = "https://www.epidemicsound.com";
export const MUSIC_URL = `${ES}/music/`;
export const ARTISTS_URL = `${ES}/artists/`;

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

export interface Artist {
  name: string;
  genre: string;
  /** Số liệu Epidemic Sound công bố: lượt xem video có nhạc của nghệ sĩ, lượt nghe trên nền tảng nghe nhạc. */
  views: string;
  streams: string;
  href: string;
  img: ImageMetadata;
  /** Nền sau ảnh (theo trang chính) và màu khối tên; lớp CSS trong Artists.astro (CSP không cho style nội tuyến). */
  bg: "sand" | "olive" | "ink" | "mist" | "lilac";
  color: "yellow" | "green" | "pink" | "orange" | "blue";
}

export const ARTISTS: Artist[] = [
  { name: "Adelyn Paik", genre: "K-Pop", views: "4 tỷ", streams: "6 triệu", href: `${ES}/artists/adelyn-paik/`, img: adelyn, bg: "sand", color: "yellow" },
  { name: "Sarah, the Illstrumentalist", genre: "Lo-fi", views: "14 tỷ", streams: "111 triệu", href: `${ES}/artists/sarah-the-illstrumentalist/`, img: sarah, bg: "olive", color: "green" },
  { name: "Christoffer Moe Ditlevsen", genre: "Cổ điển", views: "33 tỷ", streams: "14 triệu", href: `${ES}/artists/christoffer-moe-ditlevsen/`, img: christoffer, bg: "ink", color: "pink" },
  { name: "King Sis", genre: "R&B", views: "6 tỷ", streams: "27 triệu", href: `${ES}/artists/king-sis/`, img: kingSis, bg: "mist", color: "orange" },
  { name: "Ooyy", genre: "Điện tử", views: "40 tỷ", streams: "123 triệu", href: `${ES}/artists/ooyy/`, img: ooyy, bg: "lilac", color: "blue" },
  { name: "Katori Walker", genre: "Hip hop", views: "561 triệu", streams: "20 triệu", href: `${ES}/artists/katori-walker-2/`, img: katori, bg: "olive", color: "yellow" },
];
