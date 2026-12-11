# 005 — Website Epidemic Sound Việt Nam

- **Trạng thái:** Đã duyệt (09/12/2026) <!-- Nháp → Đã duyệt (ngày) → Đã xong (commit) -->
- **Người duyệt:** Việt

## Vấn đề / mục tiêu
- Khách Việt Nam (đài truyền hình, agency, thương hiệu, nhà sáng tạo) chưa có trang tiếng Việt giải thích Epidemic Sound: bản quyền, VCPMC, claim YouTube, gói doanh nghiệp.
- Email chào hàng trong Bigfish cần một link đích để khách tự tìm hiểu trước khi trả lời.
- Hai luồng:
  - **Doanh nghiệp:** để lại thông tin → email về hộp thư của Việt → tư vấn, báo giá.
  - **Nhà sáng tạo:** dẫn sang trang đăng ký chính thức của Epidemic Sound.
- Đo bằng: số form gửi mỗi tháng, số lượt bấm sang trang đăng ký.

## Người xem làm gì
1. **Trang chủ** gồm các phần:
   - Tiêu đề và 2 nút: "Cho doanh nghiệp" / "Cho nhà sáng tạo".
   - Vì sao chọn Epidemic Sound (3–4 ý).
   - Nghe thử nhạc theo chủ đề, dùng lại `music-themes.json` của Bigfish.
   - Công cụ AI (Studio, Adapt, Soundproof) và Epidemic Sound MCP.
   - Vài câu hỏi thường gặp.
   - Nút liên hệ.
2. **/doanh-nghiep:** mỗi nhóm khách có vấn đề họ gặp, cách Epidemic Sound giải quyết và nút "Nhận tư vấn". Các nhóm:
   - Đài truyền hình & OTT.
   - Agency & đơn vị sản xuất.
   - Thương hiệu.
3. **/nha-sang-tao:** lợi ích khi dùng trên YouTube, TikTok, Facebook; có cả nhạc và hiệu ứng âm thanh; nút "Đăng ký" mở trang chính thức.
4. **/cau-hoi-thuong-gap:** VCPMC, claim YouTube, dùng tiếp sau khi hết hạn, dùng cho truyền hình, công cụ AI.
5. **/lien-he:**
   - Form gồm:
     - Bắt buộc: họ tên, công ty, chức vụ, email, nhóm khách, nhu cầu.
     - Tuỳ chọn: số điện thoại.
     - Ô đồng ý xử lý dữ liệu cá nhân (Nghị định 13/2023).
   - Nút Zalo và nút email.
6. **/chinh-sach-bao-mat:** cho biết dữ liệu form dùng để làm gì và giữ trong bao lâu.

## Tiêu chí nghiệm thu
- [x] Đủ 6 trang tiếng Việt, đúng nhận diện Epidemic Sound (logo Việt gửi, chuyển sang SVG; nền sáng, ảnh collage của Epidemic Sound; font Geist).
- [x] ~~Gửi form → email tới hộp thư của Việt.~~ Bỏ ở đợt 11: không dùng form, khách nhắn thẳng qua email/Zalo.
- [x] Không gửi được form khi thiếu email hoặc chưa tick đồng ý.
- [x] Có chặn spam cơ bản: ô bẫy cho bot và giới hạn số lần gửi.
- [ ] Nút cho nhà sáng tạo mở đúng link đăng ký Việt cung cấp. *(Đang dùng trang giá chính thức; đổi bằng `PUBLIC_CREATOR_URL`.)*
- [x] ~~Nghe thử nhạc chạy được trên điện thoại.~~ Bỏ ở đợt 2 (trang chính thức không có trình nghe nhạc).
- [x] Mỗi trang có tiêu đề, mô tả và ảnh chia sẻ (OG); có sitemap. Lighthouse điện thoại: tốc độ 95–97, SEO 100.
- [x] Trên điện thoại (rộng 375px) xem và dùng tốt.
- [x] Không nêu tên đối thủ. Số liệu (số bài nhạc, hiệu ứng…) lấy từ trang chính thức của Epidemic Sound.
- [x] Repo không chứa email nhận form, số Zalo hay nội dung MLA; các thông tin này đặt bằng biến môi trường.

## Không làm (lần này)
- Bản tiếng Anh, blog/tin tức, bảng giá doanh nghiệp, chat trực tuyến.
- Đưa form vào pipeline Bigfish.
- Logo khách hàng (chưa có phép dùng).

## Ảnh hưởng & chi phí
- **Dữ liệu:**
  - Không thêm bảng, không đụng database Bigfish.
  - Form chỉ gửi email, không lưu lại. Vì có dữ liệu cá nhân nên cần trang chính sách bảo mật và ô đồng ý.
- **Tiền:**
  - Email: Resend gói miễn phí. Chưa xác minh tên miền thì Resend chỉ gửi tới email chủ tài khoản, nên tạo tài khoản Resend bằng hộp thư nhận form (hoặc xác minh tên miền).
  - Hosting: Vercel gói Hobby (Việt chọn: website chỉ thu lead, không bán hàng).
  - Tên miền: Việt mua hoặc dùng tên miền có sẵn.
- **Triển khai:**
  - Thư mục `site/` chạy thành một project hosting riêng, không ảnh hưởng Bigfish.
  - Cấu hình bỏ qua build khi `site/` không đổi.

## Đã chốt (09/12/2026)
1. Logo: Việt gửi 5 mẫu (đã duyệt thương hiệu).
2. Tên miền: tạm dùng `*.vercel.app`, tên miền chính thức gửi sau.
3. Email nhận form: hộp thư công việc của Việt, đặt bằng biến môi trường `CONTACT_TO`. Zalo: chưa có, nút tự ẩn.
4. Link nhà sáng tạo: tạm dùng trang giá chính thức.
5. Hosting: Vercel Hobby.
6. Điều khoản: chỉ tóm tắt thông tin công khai, dẫn link điều khoản chính thức `epidemicsound.com/policy/v2/legal/`.
7. Ảnh minh hoạ: tài nguyên của Epidemic Sound hoặc tự vẽ; không dùng ảnh stock.

## Kế hoạch
- **Tệp:**
  - `site/`: Astro xuất HTML tĩnh (không adapter), CSS/JS tách tệp để CSP chỉ cần `'self'`.
  - `site/api/contact.js`: Vercel Function gửi email qua Resend; ô bẫy, thời gian điền tối thiểu 3 giây, giới hạn 5 lần/10 phút mỗi IP, chỉ nhận form từ chính website. Trình duyệt không chạy JS vẫn gửi được (chuyển tới trang cảm ơn).
  - `site/vercel.json`: header bảo mật, bỏ qua build khi `site/` không đổi, không deploy nhánh `claude/**`.
  - `site/test/`: test hàm xử lý form (`npm test`).
  - `site/README.md`: cài đặt Vercel và biến môi trường.
- **Form:** bắt buộc họ tên, email, công ty/kênh, chức vụ, nhóm khách, nhu cầu và ô đồng ý; số điện thoại tuỳ chọn.
- **Kiểm tra:** build; test; chụp màn hình điện thoại và máy tính bằng Playwright (không lỗi CSP, không tràn ngang); gửi thử form; Lighthouse.

## Đợt 2 (09/12/2026, Việt yêu cầu)
- **Bỏ trình nghe nhạc** (trang chính thức không có): xoá `MusicThemes`, `themes.json`, `audiocdn` khỏi CSP.
- **Showreel 2026:** video "Epidemic Sound | Brand Showreel 2026" trên kênh YouTube chính thức. Ảnh bìa tự dựng từ ảnh collage có sẵn; bấm mới tải YouTube (`youtube-nocookie.com`), không JS thì mở YouTube. Chính sách bảo mật ghi rõ bấm xem sẽ tải YouTube.
- **Kết quả khách hàng:** khối số liệu ở trang chủ và trang Doanh nghiệp. Chỉ dùng case study công khai của Epidemic Sound (ghi rõ "khách hàng trên thế giới", không phải khách Việt Nam), chép đúng số liệu, mỗi case có link bài gốc. Chỉ chữ, không logo hay ảnh chiến dịch của khách. Số liệu nằm ở `src/data/cases.ts`.
- **Thiết kế:** showreel là khối nền tối toàn chiều ngang; kết quả là các ô màu phẳng theo bảng màu collage, số cỡ lớn. Không thêm hiệu ứng chuyển động.
- Trang riêng cho case study: chưa làm, để sau nếu cần.

### Nghiệm thu đợt 2
- [x] Không còn trình nghe nhạc, không còn `audiocdn` trong CSP.
- [x] Bấm ảnh bìa showreel thì video phát ngay trên trang; không lỗi CSP. *(Đã thử: iframe youtube-nocookie hiện đúng chỗ, CSP cho phép. Máy cloud chặn YouTube nên chưa xem được video chạy; kiểm tra sau khi deploy.)*
- [x] Mỗi số liệu khớp bài gốc và có link nguồn.
- [x] Lighthouse điện thoại giữ tốc độ ≥ 95, các mục khác 100; không tràn ngang ở 375px. *(Trang chủ 98, Doanh nghiệp 97.)*

## Đợt 3 (09/12/2026, Việt góp ý: quá nhiều chữ, thêm đồ hoạ)
- **Bớt chữ:** trang chủ, Doanh nghiệp, Nhà sáng tạo giảm khoảng 40% số từ; câu dài thành nhãn ngắn.
- **Đồ hoạ:** ảnh giao diện thật của Epidemic Sound (Studio, plugin Premiere, tìm bài tương tự, stems, làm việc nhóm); 3 bước bắt đầu thành sơ đồ màu; bảng so với cách khách đang làm (không nêu tên đối thủ).
- **Thử nhạc:** form liên hệ thêm loại "Thử nhạc trên video" với ô link video; email báo về như form tư vấn. Chính sách bảo mật ghi thêm link video.
- **Cho AI đọc (B2A):** `/llms.txt` và JSON-LD trang chủ.

### Nghiệm thu đợt 3
- [x] Số từ: trang chủ 641 → 362, Doanh nghiệp 600 → 387, Nhà sáng tạo 461 → 297.
- [x] Form thử nhạc: thiếu link hoặc link không phải http(s) thì không gửi; có link thì gửi được (đã thử ở chế độ không gửi email thật, 6/6 bài test).
- [x] `/llms.txt` và JSON-LD sinh đúng; Lighthouse điện thoại ≥ 97, các mục khác 100; không tràn ngang ở 375px.

## Đợt 4 (09/12/2026, Việt: chỉ phụ trách gói báo giá riêng)
- Trang Doanh nghiệp bỏ bảng so sánh Business / Business Plus / Enterprise; thay bằng khối "Báo giá riêng theo nhu cầu": gói Enterprise và Business Pro, tính theo người dùng, kênh, nơi phát hành, kèm nút "Nhận báo giá".
- Câu hỏi thường gặp và `/llms.txt` bỏ tên gói Business, Business Plus và mức doanh thu; trang Nhà sáng tạo giữ nguyên.
- [x] Không còn "Business Plus" hay mức USD trên trang doanh nghiệp; build đạt, không tràn ngang ở 375px, không lỗi trên trang.

## Đợt 5 (09/12/2026, Việt: web không thương mại, chỉ thu lead; không công bố bảng giá mẫu)
- Bỏ mọi bảng gói và giá: khối "Báo giá riêng" (Doanh nghiệp), bảng so sánh gói cá nhân (Nhà sáng tạo), các câu hỏi về gói, giá, thanh toán, số kênh theo gói. Thay đợt 4.
- Không nêu tên gói nào trên web; chữ "báo giá" đổi thành "tư vấn" (form, trang liên hệ, chính sách bảo mật, `/llms.txt`).
- [x] Không còn tên gói, mức giá hay bảng so sánh gói; build đạt, 6/6 test form, không tràn ngang ở 375px, không lỗi trên trang.
- Chi phí chỉ nói chung một câu: tuỳ vào lượng nội dung khách sản xuất (cuối trang Doanh nghiệp, Câu hỏi thường gặp, `/llms.txt`). Chi tiết bàn khi tư vấn.

## Đợt 6 (09/12/2026, Việt: thêm đồ hoạ chuyển động)
- Sóng nhạc ở đầu trang (trang chủ, Doanh nghiệp, Nhà sáng tạo); dải chữ chạy nơi dùng nhạc (trang chủ nền tối, Doanh nghiệp nền vàng); nội dung hiện dần khi cuộn; số liệu đếm lên.
- Tắt hết khi người xem bật "giảm chuyển động"; không có JavaScript thì trang hiện tĩnh như cũ.
- [x] Lighthouse điện thoại: trang chủ 97, Doanh nghiệp 96, các mục khác 100, CLS 0; không tràn ngang, không lỗi trên trang.

## Đợt 7 (09/12/2026, Việt: bảng giá giống trang chính, vì creator cũng vào tìm nhạc)
- Thay đợt 4–5 về giá: thêm trang **Bảng giá** (`/bang-gia/`, có trên menu) theo epidemicsound.com/pricing: Creator, Pro, Pro Plus; Business, Business Plus, Enterprise. Giá USD thanh toán theo năm, ghi ngày cập nhật và nguồn; giá theo khu vực có thể khác.
- Gói cá nhân và Business: nút "Dùng thử 30 ngày" sang epidemicsound.com. Business Plus và Enterprise: nút "Nhận tư vấn" về form (đội Việt Nam phụ trách).
- Giá nằm một chỗ: `site/src/data/pricing.ts`. Đổi giá thì sửa tệp đó và ngày cập nhật.
- [x] Lighthouse điện thoại trang Bảng giá 98, các mục khác 100; không tràn ngang ở 375px, 820–1440px; không lỗi trên trang.

## Đợt 8 (09/12/2026, Việt: video Create it Anyway, clip Studio/Adapt, đầu trang sinh động hơn)
- Trang **Video** (`/video/`, có trên menu): 6 clip tính năng AI (Studio, Adapt, trợ lý AI, Voices, chỉnh âm thanh bằng AI) và 8 tập loạt phim "Create it Anyway", lấy từ kênh YouTube chính thức. Tiêu đề dịch sang tiếng Việt; khi phát thì bật phụ đề, ưu tiên tiếng Việt.
- Trang chủ: khối "Tính năng AI mới" (3 clip) thay khối công cụ; trang Nhà sáng tạo thêm 3 clip AI.
- Video chỉ tải khi bấm (youtube-nocookie); ảnh bìa lấy từ YouTube (`i.ytimg.com`), không chép vào repo.
- Đầu trang chủ: nền động bằng ảnh collage của Epidemic Sound trôi chậm (như ảnh GIF, nhưng nhẹ hơn và nét hơn), có nút "Tạm dừng"; tắt khi người xem bật "giảm chuyển động".
- [x] Lighthouse điện thoại: trang chủ 97, Video 98; CLS 0; không tràn ngang; bấm video phát đúng chỗ.
- Thêm mục "I Made It Anyway" (chiến dịch 2026) trên trang Video: 6 video từ danh sách phát YouTube chính thức. Không đưa Instagram lên web (Việt chốt).

## Đợt 9 (09/12/2026, Việt: dùng video "Bring your story to life" làm nền đầu trang)
- Đầu trang chủ: nền là đoạn 9 giây không chữ (phong cảnh, thành phố) cắt từ video chính thức "Bring your story to life with Epidemic Sound" do Việt gửi. Tắt tiếng, phát lặp; máy tính bản 720p (1,4 MB), điện thoại 540p (0,9 MB); chỉ tải sau khi trang tải xong; có nút "Tạm dừng"; không phát khi bật "giảm chuyển động" hoặc tiết kiệm dữ liệu, khi đó chỉ hiện ảnh tĩnh.
- Nền ảnh trôi cũ chuyển xuống khối "Thử nhạc trên chính video của bạn" cuối trang chủ, có nút "Tạm dừng" riêng.
- [x] Lighthouse điện thoại trang chủ 96 (4 lần chạy), CLS 0; không tràn ngang; nút tạm dừng dừng/phát đúng.

## Đợt 10 (09/12/2026, Việt: bỏ hình cột nhạc, thêm playlist và nghệ sĩ như trang chính)
- Bỏ hình cột nhạc nhiều màu ở đầu các trang (Việt: "rất AI").
- Trang chủ thêm 2 mục theo bố cục epidemicsound.com:
  - "Chọn nhạc theo chủ đề": 8 danh sách nhạc (quảng cáo, vlog, điện ảnh, du lịch, doanh nghiệp, thể dục, thể thao, thiên nhiên) với ảnh bìa của Epidemic Sound, bấm mở danh sách trên epidemicsound.com. Web không phát nhạc.
  - "Nghệ sĩ sáng tác cho Epidemic Sound": 6 nghệ sĩ trên trang chính, cuộn ngang (vuốt trên điện thoại, nút trước/sau trên máy tính), kèm số lượt xem, lượt nghe Epidemic Sound công bố.
- Ảnh bìa, ảnh nghệ sĩ lưu trong repo (khoảng 1,2 MB ảnh gốc, Astro nén khi build). Mục nghệ sĩ bỏ ở đợt 12.
- [x] Lighthouse điện thoại trang chủ 95, CLS 0; không tràn ngang ở 375/1280/1600 px; nút cuộn nghệ sĩ chạy đúng.

## Đợt 11 (09/12/2026, Việt: không dùng Resend, khách nhắn thẳng)
- Bỏ form liên hệ, hàm `api/contact.js`, trang `/lien-he/da-gui/` và test form. Không cần biến môi trường nào để deploy.
- Trang Liên hệ: nút "Gửi email tư vấn" và "Gửi link video" (thử nhạc) mở ứng dụng email với tiêu đề, nội dung gợi ý, gửi tới `viet@epidemicsound.com.sg` (đổi được bằng `PUBLIC_CONTACT_EMAIL`); nút "Nhắn Zalo" khi có `PUBLIC_ZALO`.
- Chính sách bảo mật viết lại: website không thu thập dữ liệu; chỉ nhận những gì khách tự gửi qua email/Zalo.
- Vercel: project `epidemic-sound-vn` (tài khoản Vincez2301, nhánh `website-es-vn`, thư mục `site`).

## Đợt 12 (09/12/2026, Việt: font chưa đẹp, màu các mục chưa tách bạch như trang chính, bỏ nghệ sĩ, trang hơi giật)
- Font: tiêu đề dùng Newsreader (chữ có chân gần với font tiêu đề của trang chính, có đủ dấu tiếng Việt), nghiêng một cụm để nhấn như trang chính; thân chữ Inter (trang chính cũng dùng). Bỏ Geist.
  - Chỉ tải bộ chữ Latin và tiếng Việt, tiêu đề một độ đậm (500): tổng font 120 KB (bản đầu 360 KB vì CSS gốc của Fontsource tải thêm bộ latin-ext).
- Màu: mỗi mục một nền phẳng theo bảng màu đo trên epidemicsound.com (kem, trắng, be, xanh, hồng, vàng, xám đậm); lớp `.tone-*` đổi luôn màu chữ, nút, đường kẻ bên trong. Việt yêu cầu nên bỏ quy tắc "một màu nhấn" của `docs/tham-khao.md` cho phần nền mục; nút và liên kết vẫn đen/trắng.
- Bỏ mục "Nghệ sĩ sáng tác cho Epidemic Sound" (component, dữ liệu, 6 ảnh).
- Giảm giật: thanh menu nền đặc (bỏ hiệu ứng làm mờ phía sau, vốn tốn sức vẽ khi video đang chạy); bỏ hiệu ứng hiện dần khi cuộn; dải chữ chạy và ảnh trôi dừng khi ra khỏi màn hình.
- [x] Gộp `website-es-vn` vào `main` (Việt yêu cầu, 09/12/2026) để Vercel deploy bản chính từ `main`; lần gộp chỉ có `site/`, tài liệu, spec, không đụng Supabase hay app Bigfish. Từ nay sửa website: đẩy lên `website-es-vn` rồi gộp vào `main`.
- [x] Long task lúc tải trên link Vercel (CPU chậm 4 lần): trước 287 ms (máy tính), 365 ms (điện thoại), đo 1 lần; sau, 4 lần đo: máy tính 119–393 ms, điện thoại 135–208 ms.
- [x] Lighthouse điện thoại trên link Vercel: trang chủ 97, LCP 1,7 s, CLS 0; trợ năng, best practices, SEO 100. (Chạy thử trên máy cloud: trang chủ 93, Doanh nghiệp 94, Nhà sáng tạo 95.)
- [x] Tương phản chữ trên mọi nền ≥ 6:1 (chuẩn tối thiểu 4,5:1); không tràn ngang ở 375/1280/1600 px trên 9 trang.
- [ ] Độ mượt khi cuộn: máy cloud không đo được phần vẽ của card đồ hoạ; Việt kiểm tra trên máy thật.

## Đợt 13 (10/12/2026, Việt: bỏ chữ "mọi", mỗi mục gọn trong một màn hình, kết quả khách hàng dùng ảnh/clip thật, thử nhạc chỉ cần gửi email, dịch lại cho tự nhiên)
- Chữ: bỏ toàn bộ chữ "mọi" trên website và 14 bài blog, thay theo từng câu (toàn bộ, tất cả, đủ quyền, từng…). "Professional" dịch là "người chuyên nghiệp". Bảng giá dịch lại theo bản tiếng Anh của epidemicsound.com/pricing; sửa các câu dịch cứng ở trang Video, Nhà sáng tạo, Doanh nghiệp, Câu hỏi thường gặp. Ghi thêm vào `docs/van-phong-tieng-viet.md`.
- Kết quả khách hàng: ảnh thật lấy từ bài gốc trên epidemicsound.com (lưu trong repo, cắt 16:9). Bài nào có video của khách thì bấm phát tại chỗ: ATTN:, Eternal Group, FabFitFun, ATP Media. IMG Singapore chỉ có ảnh. Premier League không dùng video vì video trong bài là bản nhạc.
  - Trang chủ: một hàng 4 khách (IMG Singapore, ATTN:, Eternal Group, FabFitFun), điện thoại vuốt ngang.
  - Trang Doanh nghiệp: tách thành 3 mục (đài truyền hình, agency, thương hiệu), mỗi mục có ảnh/video thật của khách và số liệu.
- Thử nhạc: bỏ thẻ riêng và mẫu email soạn sẵn; trang Liên hệ chỉ còn địa chỉ email, hai dòng gợi ý (tư vấn gói, gửi kèm link video) và nút "Gửi email".
- Gọn một màn hình: giảm khoảng đệm các mục (theo chiều cao màn hình), tiêu đề nhỏ hơn; Showreel đặt tiêu đề cạnh video; chủ đề nhạc một hàng 8 ô; danh sách dài (chủ đề, kết quả, video, công cụ, bảng giá) vuốt ngang trên điện thoại; câu hỏi thường gặp thu gọn, bấm để mở.
- [x] Mỗi mục trên 7 trang chính cao không quá màn hình trừ thanh menu ở 1280×800, 1366×768 và 390×844 (đo trên bản build). Màn hình thấp hơn (điện thoại 375×667) chưa đặt mục tiêu.
- [x] Không còn chữ "mọi", "làm nghề" trong bản build; không tràn ngang ở 375/1280/1600 px; không lỗi trên trang.
- [x] Lighthouse điện thoại (máy cloud): trang chủ 93, Doanh nghiệp 96, CLS 0; trợ năng, best practices, SEO 100.
- [ ] Video khách hàng phát thật: máy cloud chặn YouTube; Việt bấm thử trên link Vercel.

## Đợt 14 (10/12/2026, Việt: không gửi lại video có nhạc cho khách; bỏ gạch ngang dài; viết lại cho giống người Việt)
- Bỏ toàn bộ lời mời "gửi link video, chúng tôi gửi lại bản có nhạc": khối cuối trang chủ đổi thành "Cần nhạc cho nhiều video?" (Gửi email tư vấn, Xem bảng giá); trang Liên hệ chỉ còn gợi ý ghi đơn vị, kênh, số video; chính sách bảo mật bỏ mục link video; `llms.txt` bỏ câu thử nhạc. Lý do: Việt không kiểm soát được nơi khách đăng video đã ghép nhạc.
- Bỏ dấu gạch ngang dài trên website và blog (khoảng số viết "50-100"). Viết lại chữ các trang cho tự nhiên (bảng giá, credit, Doanh nghiệp, Nhà sáng tạo, Video, Câu hỏi thường gặp, Liên hệ, 404). Ghi quy tắc vào `docs/van-phong-tieng-viet.md`.
- [x] Bản build không còn "thử nhạc", "link video", "gửi lại"; không còn "–" hay "—" ở các trang (kể cả blog).
- [x] Mỗi mục trang chủ và Liên hệ vẫn gọn một màn hình ở 1280×800 và 390×844; không tràn ngang.


## Đợt 15: nhạc cho cửa hàng (danh sách chờ)
Người dùng muốn giới thiệu nhạc phát tại cửa hàng (in-store music) và cho khách đăng ký danh sách chờ trước, đủ số lượng mới liên hệ.
- [x] Trang `/nhac-cho-cua-hang/`: nội dung dịch từ trang in-store của epidemicsound.com, ảnh của Epidemic Sound (không ảnh stock).
- [x] Đăng ký bằng email (mailto) với tiêu đề cố định "Danh sách chờ: nhạc cho cửa hàng" để dễ lọc trong hộp thư. Không có form, không lưu dữ liệu trên website.
- [x] Không hứa ngày ra mắt, giá, đối tác lắp đặt tại Việt Nam. Không nêu tên ứng dụng nghe nhạc hay tổ chức quản lý quyền.
- [x] Menu thêm mục "Cửa hàng" (dưới 1200px chuyển sang nút menu), trang chủ có dòng dẫn tới trang.
- [x] Chính sách bảo mật thêm mục đích giữ email danh sách chờ, `/llms.txt` thêm trang.
- [x] Mỗi mục gọn trong một màn hình (1280×800, 1366×768, 390×844), không tràn ngang.
