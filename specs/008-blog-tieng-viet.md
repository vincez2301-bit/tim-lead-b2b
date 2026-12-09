# 008 — Blog tiếng Việt (dịch blog Epidemic Sound)

- **Trạng thái:** Đã duyệt (09/12/2026) <!-- Nháp → Đã duyệt (ngày) → Đã xong (commit) -->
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
- **Chọn bài:** Việt và Claude tự chọn lọc theo từng đợt; không dịch hết 618 bài. Bỏ bài xếp hạng theo số liệu và bài so sánh với bên khác.
- **Lấy nội dung:** đọc trang bài công khai trên blog (như trình duyệt), chuyển sang Markdown sạch bằng script trong scratchpad (không nằm trong repo). Không dùng API của blog.
- **Dịch:** Claude dịch ngay trong phiên (agent phụ), theo `docs/van-phong-tieng-viet.md` (văn phong + thuật ngữ cố định). Claude đọc lại từng bài trước khi đăng. Không cần API key, không tốn tiền API; chỉ tốn hạn mức sử dụng của phiên Claude.
- **Website nhẹ:**
  - Mỗi bài là một tệp Markdown trong `site/src/content/blog/`, chỉ có chữ (khoảng 10 KB/bài).
  - Ảnh không chép vào repo; dùng thẳng ảnh trên `storage.ghost.io` (máy chủ ảnh của blog Epidemic Sound), có sẵn kích thước để không xô lệch, tải khi cuộn tới.
  - Video YouTube thành link. Trang tĩnh, không thêm JavaScript cho blog.
- **GitHub nhẹ:** thư mục `site/` không chạy GitHub Actions; mỗi đợt dịch một commit.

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
- **Tiền:** không tốn thêm (dịch trong phiên Claude, không dùng API). Vercel gói miễn phí vẫn đủ (trang tĩnh).
- **Triển khai:** chỉ nhánh `website-es-vn`, không đụng Bigfish hay `main`.

## Đã chốt (Việt trả lời 09/12/2026)
- Epidemic Sound đồng ý cho dịch và đăng lại; không có API hay bản xuất cho nội dung blog. Tự chọn lọc và đăng bài.
- Không dùng API key (key hiện có chỉ dành cho app). Dịch trong phiên Claude.
- Đợt 1: chủ đề gần khách doanh nghiệp (bản quyền, cấp phép, doanh nghiệp, kiếm tiền, marketing, YouTube).
- Bỏ qua bài xếp hạng theo số liệu.
- Không nêu tên thư viện nhạc / dịch vụ cạnh tranh trong bản dịch.

## Kế hoạch (Claude điền sau khi duyệt)
- **Tệp sửa:** `site/src/content.config.ts`, `site/src/data/blog.ts`, `site/src/pages/blog/` (danh sách, chủ đề, bài), `site/src/components/` (PostCard, TopicNav, BlogList), menu, `llms.txt`, CSP ảnh trong `site/vercel.json`.
- **Thứ tự làm:** khung trang + 2 bài dịch thử → Việt duyệt chất lượng và danh sách đợt 1 → dịch phần còn lại theo đợt.
- **Kiểm tra:** build, không tràn ngang, không lỗi CSP ảnh, Lighthouse trang bài, grep tên đối thủ trong bản dịch.
