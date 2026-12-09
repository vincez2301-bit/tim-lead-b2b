# 008 — Blog tiếng Việt (dịch blog Epidemic Sound)

- **Trạng thái:** Nháp <!-- Nháp → Đã duyệt (ngày) → Đã xong (commit) -->
- **Người duyệt:** Việt

## Vấn đề / mục tiêu
- Blog Epidemic Sound (epidemicsound.com/blog) có 618 bài, 37 chủ đề, đều bằng tiếng Anh; 536 bài cập nhật trong năm 2026.
- Đưa bản tiếng Việt lên website để khách Việt Nam tìm thấy qua Google và trợ lý AI, đọc xong thì để lại thông tin.
- Đo bằng: số lượt xem bài và số form liên hệ đến từ trang blog.

## Người dùng làm gì
1. Khách vào **Blog** trên menu: danh sách bài mới nhất, lọc theo chủ đề (Bản quyền, YouTube, Kiếm tiền, Doanh nghiệp…).
2. Mở bài: bản dịch tiếng Việt; đầu bài ghi "Dịch từ bài gốc của Epidemic Sound" kèm link bài gốc; cuối bài có khối "Nhận tư vấn".
3. Việt không phải làm gì thêm. Muốn sửa một bài thì sửa tệp chữ của bài đó (hoặc nhờ Claude).

## Cách làm cho nhanh và nhẹ
- **Lấy nội dung:** xin đội blog Epidemic Sound một bản xuất nội dung (Ghost → Settings → Export, một tệp JSON). Đây là cách nhanh và sạch nhất. Không tự lấy dữ liệu từ API của blog khi chưa được cấp.
- **Dịch:** script gọi Claude API, có bảng thuật ngữ cố định (claim, safelist, Content ID, stems…). Chạy thử 5 bài để đo chi phí thật, báo Việt trước khi chạy hết.
- **Website nhẹ:**
  - Mỗi bài là một tệp chữ Markdown, chỉ có chữ. Cả 618 bài khoảng 5 MB.
  - Ảnh không chép vào repo; dùng thẳng ảnh trên máy chủ ảnh của blog Epidemic Sound, tải chậm (lazy) khi cuộn tới.
  - Video YouTube chỉ tải khi bấm (như Showreel).
  - Trang tĩnh, không thêm JavaScript cho blog.
- **GitHub nhẹ:**
  - Thư mục `site/` không kích hoạt GitHub Actions (CI chỉ chạy cho `web/`, `supabase/` trên `main`).
  - Gom mỗi đợt dịch vào một commit, đẩy một lần.

## Tiêu chí nghiệm thu
- [ ] Trang Blog có danh sách bài, phân trang, lọc theo chủ đề.
- [ ] Mỗi bài có link bài gốc và ghi rõ là bản dịch.
- [ ] Thuật ngữ dịch thống nhất theo bảng thuật ngữ; Việt kiểm tra ngẫu nhiên 10 bài đạt.
- [ ] Lighthouse điện thoại trang bài ≥ 95; không tràn ngang ở 375px.
- [ ] Repo tăng dưới 10 MB cho toàn bộ blog.
- [ ] Trên điện thoại đọc tốt.

## Không làm (lần này)
- Tự động dịch bài mới hằng ngày (làm sau nếu cần, chạy theo lịch).
- Bình luận, đăng ký nhận bản tin.
- Chép ảnh về repo.

## Ảnh hưởng & chi phí
- **Dữ liệu:** không có dữ liệu cá nhân.
- **Tiền:** phí Claude API theo số chữ dịch; đo bằng 5 bài thử rồi báo con số trước khi dịch hết. Vercel gói miễn phí vẫn đủ (trang tĩnh).
- **Triển khai:** chỉ nhánh `website-es-vn`, không đụng Bigfish hay `main`.

## Câu hỏi còn mở
- Epidemic Sound đã đồng ý cho dịch và đăng lại blog trên trang này chưa? Xin được bản xuất JSON từ đội blog không?
- Dịch bằng Claude API (cần một API key, nhập qua form bảo mật, không dán vào chat) được không?
- Thứ tự: đợt 1 các chủ đề gần khách doanh nghiệp (bản quyền, nhạc bản quyền và cấp phép, doanh nghiệp, kiếm tiền, marketing, YouTube), đợt 2 phần còn lại?
- Bài xếp hạng theo số liệu (vd. "kênh nhiều người theo dõi nhất") lỗi thời nhanh: vẫn dịch, hay bỏ qua?

## Kế hoạch (Claude điền sau khi duyệt)
- **Tệp sửa:** …
- **Thứ tự làm:** …
- **Kiểm tra:** …
