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
- [x] Trang Blog có danh sách bài, phân trang (12 bài/trang), lọc theo chủ đề.
- [x] Mỗi bài có link bài gốc và ghi rõ là bản dịch.
- [ ] Thuật ngữ dịch thống nhất theo bảng thuật ngữ; Việt kiểm tra ngẫu nhiên 10 bài đạt.
- [x] Lighthouse điện thoại trang bài ≥ 95; không tràn ngang ở 375px. (Bài dài nhất: 98; 14 bài không tràn.)
- [x] Repo tăng dưới 10 MB cho toàn bộ blog. (14 bài: 236 KB.)
- [x] Trên điện thoại đọc tốt.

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

## Đợt 1 đã đăng (09/12/2026)
- 12 bài: nhạc không bản quyền, 10 hiểu lầm khi cấp phép, tránh bị kiện, thương hiệu dùng nhạc trên mạng xã hội, rủi ro trên mạng xã hội, luật sư hướng dẫn thương hiệu, giấy phép trực tiếp, nhạc AI và các vụ kiện, thương hiệu có nên dùng nhạc AI, kiếm tiền trên YouTube 2026, DMCA, nhạc có bản quyền trên Instagram. Cộng 2 bài thử: 14 bài.
- Tên dịch vụ/thư viện nhạc khác và công ty tạo nhạc AI được nói chung chung (ví dụ "nền tảng A, nền tảng B" trong bài vụ kiện).
- Link giữa các bài đã dịch trỏ về bản tiếng Việt.
- Còn: Việt đọc kiểm tra ngẫu nhiên.


## Đợt 2 đã đăng (17/12/2026)
- 12 bài: doanh nghiệp cần hơn nhạc royalty-free, cẩm nang dùng nhạc cho doanh nghiệp lớn, chọn đối tác âm nhạc, nhạc trong nội dung thể thao, âm thanh giúp thương hiệu nổi bật, sonic branding là gì, kể chuyện bằng âm thanh, thương hiệu học gì từ nhà sáng tạo, KPI đo hiệu quả nội dung, thêm nhạc vào video YouTube, kiếm tiền từ YouTube Shorts, RPM trên YouTube. Tổng 26 bài.
- Bỏ bài luật bản quyền EU 2019 vì đã cũ.
- Link tải cẩm nang của Epidemic Sound toàn cầu được đổi thành lời mời liên hệ đội ngũ Việt Nam.
- Số liệu thống nhất với bài đã đăng: kho hơn 55.000 bài, nghệ sĩ được trả 2.000-8.000 USD mỗi bài (quý 1/2026).
- Giữ nguyên các tên riêng và số liệu nghiên cứu của bài gốc (ví dụ "Twitter" trong bài KPI viết năm 2021).
- Còn: Việt đọc kiểm tra ngẫu nhiên.

## Đợt 3 đã đăng (17/12/2026)
- 12 bài: cấp phép nhạc cho nội dung KOL/KOC (Influencer Workflows), mô hình cấp phép của Epidemic Sound, chọn nhạc cho video marketing B2B, cấp phép nhạc cho game, nhạc cho podcast, cam kết của Epidemic Sound về AI, quảng cáo Facebook, Instagram, YouTube, TikTok, dùng cả bài nhạc trên TikTok, giọng đọc AI. Tổng 38 bài.
- Link trang bán hàng của Epidemic Sound toàn cầu được đổi về /doanh-nghiep/, /bang-gia/ hoặc /lien-he/. Giữ link case study khách hàng (Starwave, Slate).
- Số liệu thống nhất: kho hơn 55.000 bài, 250.000 hiệu ứng âm thanh (sửa cả 2 bài đợt 1), tiền trả nghệ sĩ theo số quý 1/2026.
- Đã xác nhận: giọng đọc AI có sẵn trong nền tảng. Influencer Workflows đi kèm gói Enterprise (thương hiệu thêm KOL/KOC vào tài khoản, kênh của họ được safelist).
- Còn: Việt đọc kiểm tra ngẫu nhiên.

## Đợt 4 đã đăng (18/12/2026)
- Chọn từ trang onboarding của Epidemic Sound (bài được đọc nhiều, đã dịch sang 6 thứ tiếng, chưa có tiếng Việt).
- 6 bài: kiếm tiền trên Facebook, TikTok LIVE, stems trong âm nhạc, viết kịch bản video YouTube, thử nghiệm A/B thumbnail YouTube, CapCut. Tổng 44 bài.
- Bỏ qua: bài xếp hạng (nền tảng trả tiền nhiều nhất, kênh YouTube nhiều người xem nhất), bài ghi năm 2024, Twitch, X, bài chỉ hợp người làm nội dung cá nhân (lên xu hướng, 1.000 người theo dõi Instagram, 8D audio).
- Việt chốt: giữ như hiện tại, không dịch nhóm bài cho người làm nội dung cá nhân.

## Đợt 5 đã đăng (18/12/2026)
- 10 bài cho doanh nghiệp: Đạo luật AI của EU, cấp phép nhạc để kiếm tiền an toàn, chọn nhạc cho video cảm nhận khách hàng, 4 mẹo sonic branding, spec ad, TikTok Shop, thêm nhạc vào TikTok, thêm nhạc vào Instagram, tìm nhạc bằng công cụ AI, chọn nhạc cho video. Tổng 54 bài.
- Bỏ qua: bài quá ngắn (EU Copyright Directive), bài khách mời của trang khác, bài trùng chủ đề đã có (nhạc cho video thể thao), bài năm 2019 cho công ty sản xuất video.
- Bài TikTok Shop ghi rõ danh sách 8 thị trường là số liệu năm 2023.
- Thanh phân trang blog cho phép xuống dòng trên điện thoại (5 trang trở lên bị tràn ngang).
