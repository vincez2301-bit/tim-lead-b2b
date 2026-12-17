# 009 — Hiệu quả từng email tiếp cận

- **Trạng thái:** Đã xong phần code (17/12/2026), còn xem trên app thật <!-- Nháp → Đã duyệt (ngày) → Đã xong (commit) -->
- **Người duyệt:** Việt

## Vấn đề / mục tiêu

Trang Kết quả tiếp cận đã cho biết bao nhiêu khách trả lời, theo nhóm khách và theo kênh. Nhưng chưa cho biết khách trả lời sau email nào trong 6 email tiếp cận. Vì vậy khi muốn sửa mẫu email, ta chỉ đoán.

Mục tiêu: nhìn một bảng là biết email nào khách hay trả lời, email nào ít, để chỉ viết lại đúng mẫu đó.

## Người dùng làm gì

1. Mở **Kết quả tiếp cận**, chọn khoảng thời gian như hiện nay (7, 30 hoặc 90 ngày).
2. Kéo xuống phần mới **Theo từng email**. Bảng có 6 dòng, mỗi dòng là một email (Email mở lời, Theo dõi 1 đến 4, Chia tay).
3. Mỗi dòng có: số khách đã nhận email đó, số khách trả lời sau email đó, số khách quan tâm, số khách từ chối, tỉ lệ trả lời.
4. Chọn nhóm khách ở ô lọc phía trên bảng (Tất cả, Đài truyền hình, MCN, Production house / agency, Hãng phim / hậu kỳ, Nhãn hàng) để xem riêng từng nhóm.
5. Bấm tên email để mở đúng mẫu đó trong Kho nội dung và sửa.

## Cách tính

- **Đã nhận:** số khách được gửi email bước N trong khoảng thời gian đã chọn (tính theo ngày gửi).
- **Trả lời:** trong số khách đó, khách có lần trả lời đầu tiên rơi vào sau email bước N. Lần trả lời được tính cho **email tiếp cận gần nhất gửi trước nó**.
- Ví dụ (dữ liệu giả): khách A nhận email 1, 2, 3 rồi trả lời. Lần trả lời đó tính cho email 3, không tính cho email 4.
- Không dùng số bước đang lưu trên dòng "Khách trả lời", vì số đó là email *sắp* gửi chứ không phải email khách đã đọc.
- **Quan tâm:** trong số khách trả lời, khách có lúc được ghi "Quan tâm". **Từ chối:** khách từ chối ngay mà chưa trả lời trước đó, tính theo cùng cách. Khách đã trả lời, báo giá rồi mới từ chối thì không tính cho email tiếp cận.
- Mỗi khách chỉ tính một lần trả lời (lần đầu). Chỉ tính 6 email tiếp cận. Các bước sau khi khách đã trả lời (báo giá, hợp đồng) không nằm trong bảng này.
- Dòng nào có dưới 5 khách đã nhận thì hiện "chưa đủ dữ liệu" thay cho tỉ lệ. Luôn hiện số thật dạng `2/14` bên cạnh tỉ lệ.

## Tiêu chí nghiệm thu

- [x] Trang Kết quả tiếp cận có thêm phần "Theo từng email", 6 dòng, đúng tên các email trong lịch đang dùng.
- [x] Ví dụ giả ở trên (email 1, 2, 3 rồi trả lời) cho ra: email 3 được 1 trả lời, email 4 không có.
- [x] Khách trả lời sau email cuối (Chia tay) vẫn được tính cho email Chia tay.
- [x] Ô lọc nhóm khách đổi số liệu đúng. Dòng dưới 5 khách hiện "chưa đủ dữ liệu".
- [x] Bấm tên email mở đúng mẫu trong Kho nội dung.
- [x] Trên điện thoại vẫn dùng được: bảng 6 dòng, không tràn ngang.
- [ ] Xem trên app thật với dữ liệu thật (Việt).

## Không làm (lần này)

- So sánh bộ mẫu cũ và mới (v8 với v9). Hệ thống chưa lưu email nào dùng bộ mẫu nào. Xem câu hỏi 2.
- Đo tỉ lệ mở email hay bấm link: email gửi từ Gmail nên app không biết.
- Bảng chéo 6 email × 5 nhóm khách trên cùng một màn hình (quá rộng cho điện thoại, mỗi ô lại quá ít dữ liệu).

## Ảnh hưởng & chi phí

- **Dữ liệu:** không thêm bảng, cột hay migration. Chỉ đọc thêm cột `step` của bảng `activities` vốn đã có, trong phạm vi quyền đọc hiện tại.
- **Hạn mức / tiền:** không tốn thêm (không gọi Serper, YouTube hay gửi email).
- **Triển khai:** chỉ sửa giao diện app (`web/`). Push lên `main` thì Vercel tự cập nhật app, không đụng Supabase.

## Câu hỏi còn mở

1. Từ chối: cột riêng, không cộng vào tỉ lệ trả lời (Việt chốt 17/12/2026).
2. So bộ mẫu cũ và mới: ô "Email gửi" có thêm "Trước 13/12 (bộ mẫu cũ)" và "Từ 13/12 (bộ mẫu mới)", không sửa cơ sở dữ liệu.
3. Ngưỡng "chưa đủ dữ liệu": 5 khách (Việt chốt 17/12/2026).

## Kế hoạch (Claude điền sau khi duyệt)

- **Tệp sửa:** `web/src/lib/stepStats.ts` (mới, hàm tính thuần), `web/src/pages/Results.tsx` (phần "Theo từng email"), `web/src/pages/Library.tsx` (mở đúng bước và nhóm khách từ đường link `?step=&segment=`), `web/src/styles.css`.
- **Thứ tự làm:** hàm tính và kiểm tra bằng dữ liệu giả, rồi giao diện, rồi đường link sang Kho nội dung.
- **Kiểm tra:** 15 ca dữ liệu giả cho hàm tính (ví dụ 1, 2, 3 rồi trả lời; trả lời sau Chia tay; từ chối không có số bước; trả lời hai lần; khoảng thời gian theo giờ Việt Nam; lọc nhóm khách) đều đúng, thêm 2 ca từ chối (từ chối sau khi đã trả lời thì không tính). Trang tải đủ dữ liệu theo từng trang 1000 dòng (giới hạn của Supabase), thử với 1.400 dòng giả. Build đạt. Chạy app với Supabase giả: máy tính và điện thoại 390px không tràn ngang, bấm tên email mở đúng bước trong Kho nội dung.
