# 007 — Báo giá có phương án khuyên dùng + email bước 18 giảm rủi ro (JOLT)

- **Trạng thái:** Nháp <!-- Nháp → Đã duyệt (ngày) → Đã xong (commit) -->
- **Người duyệt:** Việt

## Vấn đề / mục tiêu
- Báo giá hiện chỉ có một phương án.
- Khi khách lưỡng lự, mình hay gửi thêm tài liệu hoặc thêm lựa chọn, khiến khách càng khó quyết.
- Email bước 18 hiện chỉ "giải đáp băn khoăn".

Theo JOLT, khách lưỡng lự thường vì sợ chọn sai chứ không phải vì không thích:
- **J:** nhận ra khách đang lưỡng lự.
- **O:** đưa ra một khuyến nghị rõ ràng.
- **L:** không mở thêm lựa chọn mới.
- **T:** gỡ bớt rủi ro cho khách.

Mục tiêu:
- Báo giá có một phương án **Khuyên dùng** rõ ràng, kèm một phương án **Khởi đầu** nhỏ hơn.
- Email bước 18 giúp khách bớt sợ chọn sai.

Đo bằng: tỉ lệ báo giá được chấp nhận; số ngày từ Đề xuất đến Thắng.

## Người dùng làm gì
1. Mở **Tạo báo giá** như hiện nay. Có thêm công tắc **Thêm phương án khởi đầu**, mặc định tắt.
2. Bật công tắc thì:
   - Phần đang nhập là phương án **Khuyên dùng**.
   - Một khối thứ hai lấy dòng từ bảng giá cho phương án **Khởi đầu** (ít người dùng hoặc ít kênh hơn).
   - Tối đa 2 phương án.
3. Nhập 1 dòng **Vì sao khuyên dùng** (tối đa 200 ký tự). Nếu deal đã có SPICED (spec 006), app điền sẵn từ ô Vấn đề và Ảnh hưởng để sửa.
4. Chọn 1–2 **cam kết giảm rủi ro** từ danh sách admin nhập ở Cài đặt → Bảng giá. Chỉ chọn được trong danh sách; danh sách trống thì mục này ẩn.
5. PDF và email báo giá theo thứ tự:
   - Phương án Khuyên dùng (có nhãn và dòng "vì sao").
   - Phương án Khởi đầu.
   - Cam kết giảm rủi ro.
6. Khi khách đồng ý, nút **Khách chọn** hỏi khách chọn phương án nào. Phương án còn lại tự chuyển "từ chối"; ARR của deal lấy theo phương án được chọn.
7. **Email bước 18 "Trả lời băn khoăn"** (bộ mẫu v9):
   - Ghi nhận băn khoăn của khách, lưỡng lự là bình thường.
   - Nhắc lại đúng một khuyến nghị, không đưa lựa chọn mới.
   - Nêu cam kết giảm rủi ro.
   - Kết thúc bằng một bước nhỏ, ví dụ "Anh/chị trả lời OK, em gửi hợp đồng phương án khuyên dùng".
   - Cách dùng như bộ v7/v8: bấm "Dùng bộ mới", bộ cũ được sao lưu.

## Tiêu chí nghiệm thu
- [ ] Báo giá một phương án giữ nguyên như cũ (PDF, email, số báo giá).
- [ ] Báo giá hai phương án: PDF và email đúng thứ tự, có nhãn Khuyên dùng; tổng tiền từng phương án do database tính.
- [ ] Khách chọn một phương án thì phương án kia thành "từ chối", ARR của deal đúng phương án đã chọn.
- [ ] Chỉ chọn được cam kết có trong Cài đặt; danh sách trống thì mục này ẩn.
- [ ] Email bước 18 v9 xem trước được với khách thật, không hứa điều gì ngoài danh sách cam kết.
- [ ] Trên điện thoại vẫn tạo được báo giá.

## Không làm (lần này)
- Ba phương án trở lên.
- Tự động giảm giá.
- Tự gửi email.

## Ảnh hưởng & chi phí
- **Dữ liệu:**
  - `quotes` thêm cột `variant` (khuyên dùng / khởi đầu; để trống là báo giá một phương án), `pair_id` (nối hai phương án), `reason` (tối đa 200 ký tự).
  - `settings.price_book` thêm danh sách `risk_reducers`.
  - Mẫu email bước 18 v9.
  - RLS giữ như hiện nay.
- **Hạn mức / tiền:** không tốn thêm.
- **Triển khai:** 2 migration (báo giá, mẫu email v9) và sửa web. Đẩy `main` là chạy thật.

## Câu hỏi còn mở
- **Cam kết giảm rủi ro nào bạn được phép đưa ra?** Ví dụ: nâng cấp giữa kỳ chỉ trả phần chênh lệch; bắt đầu gói tháng rồi chuyển gói năm; dùng thử. Danh sách nhập trong Cài đặt nên nằm trong database, không ghi vào repo công khai.
- **Số báo giá:** hai phương án dùng chung một số có đuôi A/B (đề xuất, khách dễ nhắc lại), hay hai số riêng?

## Kế hoạch (Claude điền sau khi duyệt)
- **Tệp sửa:** …
- **Thứ tự làm:** …
- **Kiểm tra:** …
