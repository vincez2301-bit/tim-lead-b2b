# 005 — Website Epidemic Sound Việt Nam

- **Trạng thái:** Nháp <!-- Nháp → Đã duyệt (ngày) → Đã xong (commit) -->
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
- [ ] Đủ 6 trang tiếng Việt, đúng nhận diện Epidemic Sound (logo, màu, font theo brand guide Việt gửi).
- [ ] Gửi form → email tới hộp thư của Việt trong vòng 1 phút, đủ các trường; khách thấy thông báo "Đã nhận".
- [ ] Không gửi được form khi thiếu email hoặc chưa tick đồng ý.
- [ ] Có chặn spam cơ bản: ô bẫy cho bot và giới hạn số lần gửi.
- [ ] Nút cho nhà sáng tạo mở đúng link đăng ký Việt cung cấp.
- [ ] Nghe thử nhạc chạy được trên điện thoại.
- [ ] Mỗi trang có tiêu đề, mô tả và ảnh chia sẻ (OG); có sitemap. Điểm Lighthouse trên điện thoại đạt ≥ 90 cho tốc độ và SEO.
- [ ] Trên điện thoại (rộng 375px) xem và dùng tốt.
- [ ] Không nêu tên đối thủ. Số liệu (số bài nhạc, hiệu ứng…) lấy từ trang chính thức của Epidemic Sound.
- [ ] Repo không chứa email nhận form, số Zalo hay nội dung MLA; các thông tin này đặt bằng biến môi trường.

## Không làm (lần này)
- Bản tiếng Anh, blog/tin tức, bảng giá doanh nghiệp, chat trực tuyến.
- Đưa form vào pipeline Bigfish.
- Logo khách hàng (chưa có phép dùng).

## Ảnh hưởng & chi phí
- **Dữ liệu:**
  - Không thêm bảng, không đụng database Bigfish.
  - Form chỉ gửi email, không lưu lại. Vì có dữ liệu cá nhân nên cần trang chính sách bảo mật và ô đồng ý.
- **Tiền:**
  - Email: dùng lại tài khoản Resend đang gửi email nhắc việc; gói miễn phí đủ cho lượng form dự kiến.
  - Hosting: gói Hobby (miễn phí) của Vercel chỉ cho dùng phi thương mại. Website bán hàng cần Vercel Pro hoặc Cloudflare Pages (miễn phí, cho phép thương mại).
  - Tên miền: Việt mua hoặc dùng tên miền có sẵn.
- **Triển khai:**
  - Thư mục `site/` chạy thành một project hosting riêng, không ảnh hưởng Bigfish.
  - Cấu hình bỏ qua build khi `site/` không đổi.

## Câu hỏi còn mở (Việt gửi giúp)
1. Logo (SVG) và brand guide (màu, font).
2. Tên miền.
3. Email nhận form, số Zalo.
4. Link đăng ký cho nhà sáng tạo (có mã giới thiệu hay không).
5. Hosting: Vercel Pro hay Cloudflare Pages.
6. Những điều khoản gói doanh nghiệp được phép công khai: số kênh safelist, dùng tiếp sau khi hết hạn, công cụ AI theo gói…
7. Ảnh và video minh hoạ: lấy từ bộ tài nguyên thương hiệu của Epidemic Sound hay dùng ảnh stock.

## Kế hoạch (Claude điền sau khi duyệt)
- **Tệp sửa:**
  - `site/`: Astro xuất HTML tĩnh, nhanh và tốt cho SEO.
  - Một hàm xử lý form, gửi email qua Resend.
  - `site/README.md`.
- **Thứ tự làm:**
  1. Khung và nhận diện.
  2. Trang chủ.
  3. Các trang còn lại.
  4. Form và gửi email.
  5. SEO và ảnh chia sẻ.
  6. Kiểm tra trên điện thoại.
- **Kiểm tra:**
  - Build.
  - Chụp màn hình bản điện thoại và máy tính bằng Playwright.
  - Gửi thử form.
  - Chạy Lighthouse.
