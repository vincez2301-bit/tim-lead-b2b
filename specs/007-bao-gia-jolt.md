# 007 — Báo giá có phương án khuyên dùng + email bước 18 giảm rủi ro (JOLT)

- **Trạng thái:** Đã xong phần code (9073898 + commit đánh dấu), còn thử giao diện trên app thật (09/12/2026) <!-- Nháp → Đã duyệt (ngày) → Đã xong (commit) -->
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
4. Bật **Kèm ghi chú mở rộng** (mặc định bật khi có phương án Khởi đầu). Nội dung do admin nhập một lần ở Cài đặt → Bảng giá; cách đã chốt là khách bắt đầu với phương án nhỏ, cần nâng cấp giữa kỳ thì mua thêm **top-up**, không phải ký lại. Cài đặt trống thì mục này ẩn.
5. PDF và email báo giá theo thứ tự:
   - Phương án Khuyên dùng (có nhãn và dòng "vì sao").
   - Phương án Khởi đầu.
   - Ghi chú mở rộng (tiêu đề cho khách: "Mở rộng khi cần").
6. Khi khách đồng ý, nút **Khách chọn** hỏi khách chọn phương án nào. Phương án còn lại tự chuyển "từ chối"; ARR của deal lấy theo phương án được chọn.
7. **Email bước 18 "Trả lời băn khoăn"** (bộ mẫu v9):
   - Ghi nhận băn khoăn của khách, lưỡng lự là bình thường.
   - Nhắc lại đúng một khuyến nghị, không đưa lựa chọn mới.
   - Nhắc rằng có thể bắt đầu nhỏ, cần thêm giữa kỳ thì mua top-up.
   - Kết thúc bằng một bước nhỏ, ví dụ "Anh/chị trả lời OK, em gửi hợp đồng phương án khuyên dùng".
   - Cách dùng như bộ v7/v8: bấm "Dùng bộ mới", bộ cũ được sao lưu.

## Tiêu chí nghiệm thu
- [x] Báo giá một phương án giữ nguyên như cũ (PDF, email, số báo giá).
- [x] Báo giá hai phương án: PDF và email đúng thứ tự, có nhãn Khuyên dùng; tổng tiền từng phương án do database tính. *(PDF: thử bằng dữ liệu giả, mở từ A hay B đều in cả hai, vừa 1 trang A4. Email: chạy thử hàm soạn email, đúng thứ tự A → lý do → B → Mở rộng khi cần → "chọn A/B", không có thuật ngữ.)*
- [ ] Khách chọn một phương án thì phương án kia thành "từ chối", ARR của deal đúng phương án đã chọn.
- [ ] Ghi chú mở rộng lấy đúng nội dung trong Cài đặt; Cài đặt trống thì mục này ẩn.
- [ ] Email bước 18 v9 xem trước được với khách thật; không hứa điều gì ngoài top-up.
- [x] Email và PDF gửi khách không có chữ JOLT hay thuật ngữ bán hàng; chỉ có "Khuyên dùng", "Khởi đầu", "Mở rộng khi cần".
- [ ] Trên điện thoại vẫn tạo được báo giá.
- [x] (11/12/2026, Việt: không gửi lại video có nhạc cho khách) Mẫu v9 bỏ lời mời khách gửi video để ghép thử nhạc: bước 1 (P.S.), bước 3, bước 14 chỉ gửi danh sách bài nhạc gợi ý (link epidemicsound.com). Lịch v7 đổi tên và gợi ý bước 1, 3, 14; việc đang hẹn của deal còn mở đổi theo tên mới. Tiêu đề và nội dung gửi khách không còn gạch ngang dài (bước 15, 16, 18, 19 dùng "Đề xuất hợp tác giữa Epidemic Sound và {cong_ty}"). Bộ đang dùng còn nguyên v8 / lịch còn nguyên v6 thì tự nâng khi deploy, đã sửa thì bấm "Dùng bộ mới" ở Kho nội dung. *(Test SQL: không còn cụm thử nhạc, không gạch ngang dài, lịch v7, tự nâng và đổi tên việc đang hẹn.)*

## Không làm (lần này)
- Ba phương án trở lên.
- Tự động giảm giá.
- Tự gửi email.

## Ảnh hưởng & chi phí
- **Dữ liệu:**
  - `quotes` thêm cột `variant` (khuyên dùng / khởi đầu; để trống là báo giá một phương án), `pair_id` (nối hai phương án), `reason` (tối đa 200 ký tự).
  - Hai phương án dùng chung một số báo giá, thêm đuôi: BG-2026-0012-A (Khuyên dùng) và BG-2026-0012-B (Khởi đầu). Khách chỉ cần nói "chọn A" hoặc "chọn B".
  - `settings.price_book` thêm ô chữ `upgrade_note` (ghi chú mở rộng), admin nhập trong app.
  - Mẫu email bước 18 v9.
  - RLS giữ như hiện nay.
- **Hạn mức / tiền:** không tốn thêm.
- **Triển khai:** 2 migration (báo giá, mẫu email v9) và sửa web. Đẩy `main` là chạy thật.

## Đã chốt (Việt trả lời 09/12/2026)
- Nâng cấp giữa kỳ: khách mua thêm top-up. Đây là cách giảm rủi ro duy nhất đưa vào báo giá và email.
- Thuật ngữ bán hàng không đưa ra cho khách.
- Số báo giá: chung một số, đuôi A/B (Claude chọn, vì khách dễ nhắc lại). Mỗi cặp A/B làm bỏ qua một số thứ tự (báo giá sau cặp 0012 là 0014); không ảnh hưởng gì, chỉ là số không liền nhau.
- Cả hai phương án lấy từ bảng giá riêng của Việt (gói Business Plus và Enterprise, báo giá riêng). Website không đăng bảng giá hay bảng so sánh gói.

## Kế hoạch (Claude điền sau khi duyệt)
- **Tệp sửa:**
  - `supabase/migrations/20261209000200_quote_options.sql`: cột `variant`, `pair_id`, `reason`, `upgrade_note`; trigger đánh số A/B; mẫu email v9 (gộp cả hai vào một migration).
  - `web/src/lib/quotes.ts`: kiểu dữ liệu, email hai phương án, gom nhóm A/B.
  - `web/src/components/ClosePlan.tsx`: tạo A rồi B (B lỗi thì xoá A), gửi, khách chọn A/B, ARR theo phương án chọn.
  - `web/src/pages/QuotePrint.tsx`: mở A hay B đều in cả hai, A trước.
  - `web/src/pages/Settings.tsx` (ô "Mở rộng khi cần"), `Today.tsx` (hiện A), `Library.tsx` (bộ mẫu v9).
- **Thứ tự làm:** migration + test SQL → lib → khung chốt → trang in → Cài đặt, Hôm nay, Thư viện.
- **Kiểm tra:** `tests/sql/99d_quote_options_test.sql` (số A/B, chặn B lẻ, quyền), toàn bộ test SQL, `npm run build`.
