# 006 — Trang chuẩn bị 1 trang + ghi chú SPICED

- **Trạng thái:** Đã xong phần code (679dd91), còn thử giao diện trên app thật (09/12/2026) <!-- Nháp → Đã duyệt (ngày) → Đã xong (commit) -->
- **Người duyệt:** Việt

## Vấn đề / mục tiêu
- Khi khách trả lời, phải mở nhiều tab (công ty, người liên hệ, lịch sử, đánh giá) mới nắm được khách.
- Sau buổi trao đổi, ghi chú là chữ tự do nên dễ sót ba điều quan trọng nhất: khách gặp vấn đề gì, vì sao phải xong trước ngày nào, ai quyết định.
- Ngày chốt dự kiến điền theo cảm tính nên dự báo hay lệch.

Mục tiêu:
- Chuẩn bị một cuộc gọi trong dưới 2 phút.
- Deal từ bước Gặp trở đi đều ghi đủ 5 ý SPICED.
- Ngày chốt dự kiến gắn với một mốc thật của khách.

Đo bằng: tỉ lệ deal ở Gặp/Đề xuất có đủ SPICED; độ lệch giữa ngày chốt dự kiến và ngày thắng thật.

## Người dùng làm gì
1. Khi bấm **Khách trả lời**, deal chuyển sang Đã phản hồi (như hiện nay) và panel deal có thêm nút **Chuẩn bị gọi**. Nút này cũng có ở bước Gặp và Đề xuất.
2. **Trang chuẩn bị** chỉ để đọc, vừa một trang A4, in hoặc lưu PDF bằng trình duyệt. Dữ liệu lấy từ app:
   - **Khách:** tên, nhóm, thành phố, website; kênh YouTube nếu app đã tìm được.
   - **Người trao đổi:** tên, chức danh, email, có phải người quyết định không (lấy từ tiêu chí đánh giá "decision_maker").
   - **Đã trao đổi:** 5 hoạt động gần nhất và ghi chú lần khách trả lời gần nhất.
   - **Đánh giá:** các tiêu chí đã trả lời; tiêu chí nào chưa rõ thì thành câu hỏi gợi ý.
   - **Rủi ro đã biết:** nhà cung cấp hiện tại, ngày hết hợp đồng với họ, lý do từ chối trước đây (nếu có).
   - **SPICED còn thiếu:** mỗi ý trống có một câu hỏi gợi ý.
3. Sau buổi trao đổi, tab Đánh giá có thêm khối **SPICED** gồm 5 ô ngắn:
   - **S, Hiện trạng:** đang làm nhạc thế nào, bao nhiêu video mỗi tháng, đăng ở đâu.
   - **P, Vấn đề:** bị claim, bị tắt tiếng, mất thời gian tìm nhạc…
   - **I, Ảnh hưởng:** con số nếu có (số giờ, số tiền, số video bị chặn).
   - **CE, Mốc thời gian:** sự kiện bắt buộc phải xong trước, kèm ngày (ra mắt chiến dịch, hết hợp đồng nhà cung cấp cũ, mùa Tết…).
   - **D, Quyết định:** ai duyệt, quy trình duyệt, cần giấy tờ gì.
4. Nhập ngày cho mốc thời gian thì app gợi ý **ngày chốt dự kiến**: 14 ngày trước mốc, riêng đài truyền hình 30 ngày (ký lâu hơn). Phải bấm "Dùng làm ngày chốt" mới lưu; app không tự ghi đè.
5. Chuyển deal sang Đề xuất khi SPICED còn trống thì app nhắc, nhưng không chặn.

## Tiêu chí nghiệm thu
- [ ] Deal sang Đã phản hồi thì thấy nút Chuẩn bị gọi. Trang chuẩn bị in vừa 1 trang A4. *(Trang in: đã thử bằng dữ liệu giả, vừa 1 trang A4; nút: chưa bấm thử.)*
- [x] Trang chuẩn bị chỉ hiện dữ liệu đã có. Mục trống ghi "chưa có" kèm câu hỏi gợi ý, không tự đặt ra nội dung.
- [ ] Lưu SPICED rồi mở lại thấy đúng; mỗi ô tối đa 500 ký tự. *(Giới hạn 500 ký tự và ngày hợp lệ: test SQL đạt; lưu trên app: chưa bấm thử.)*
- [ ] Khi có ngày mốc, nút "Dùng làm ngày chốt" điền ngày chốt dự kiến = ngày mốc − 14 ngày (đài truyền hình − 30 ngày), không sớm hơn hôm nay.
- [ ] Sang Đề xuất khi thiếu SPICED thì hiện nhắc, vẫn chuyển được.
- [x] Chữ SPICED và các thuật ngữ bán hàng chỉ hiện trong app, không xuất hiện trong email, báo giá hay tài liệu gửi khách.
- [ ] Trên điện thoại vẫn đọc và nhập được.

## Không làm (lần này)
- AI tóm tắt hay gợi ý câu hỏi.
- Ghi âm cuộc gọi.
- Tự gửi email.
- Bắt buộc phải điền SPICED.

## Ảnh hưởng & chi phí
- **Dữ liệu:**
  - Thêm cột `deals.spiced` (jsonb: 5 ô chữ và 1 ngày), có ràng buộc kiểu và độ dài.
  - Quyền giữ theo deal (RLS không đổi).
  - Chứa thông tin kinh doanh của khách, không thêm dữ liệu cá nhân mới.
- **Hạn mức / tiền:** không tốn thêm (không gọi Google, YouTube hay AI).
- **Triển khai:** 1 migration và sửa web. Đẩy `main` là chạy thật.

## Đã chốt (Việt trả lời 09/12/2026)
- Thuật ngữ SPICED chỉ dùng nội bộ trong app, không đưa ra cho khách.
- Đài truyền hình lùi 30 ngày trước mốc; nhóm khác 14 ngày.

## Kế hoạch (Claude điền sau khi duyệt)
- **Tệp sửa:**
  - `supabase/migrations/20261209000100_spiced.sql`: cột `deals.spiced`, hàm kiểm tra `spiced_ok`, quyền sửa cột, tạo lại view `deal_board`.
  - `tests/sql/99c_spiced_test.sql`.
  - `web/src/lib/pipeline.ts`: kiểu `Spiced`, câu hỏi gợi ý, `spicedMissing`, `spicedReminder`, `closeFromCritical`.
  - `web/src/components/DealPanel.tsx`: khối SPICED ở tab Đánh giá, link "Chuẩn bị gọi", câu nhắc khi sang Đề xuất.
  - `web/src/pages/Pipeline.tsx`: câu nhắc khi kéo deal sang Đề xuất.
  - `web/src/pages/CallPrep.tsx` (route `/deals/:id/chuan-bi`), `web/src/App.tsx`, `web/src/styles.css`.
- **Thứ tự làm:** migration + test SQL → hàm trong `pipeline.ts` → panel deal → trang chuẩn bị.
- **Kiểm tra:** `scripts/test-db.sh` (chạy với quyền `authenticated`), `cd web && npm run build`, xem trang chuẩn bị bằng dữ liệu giả.
