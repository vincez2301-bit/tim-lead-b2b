# Tham khảo cho phiên Claude Code

## Mẹo tiết kiệm token

### Chọn model
- Việc hằng ngày chạy Sonnet, Opus chỉ làm advisor. Cấu hình ở `.claude/settings.json`:
  ```json
  {"model": "sonnet", "advisorModel": "opus"}
  ```
- Chỉ hỏi advisor ở ba lúc: trước khi chốt kế hoạch, khi gặp cùng một lỗi lần thứ hai, và trước khi báo xong.
- Việc khó và rủi ro cao (cơ sở dữ liệu, migration, bảo mật, thanh toán, lỗi khó tìm) thì gõ `/model opus`, xong đổi lại Sonnet.
- Tra cứu đơn giản (tìm tệp, tìm chỗ gọi một hàm, tra tài liệu API) giao cho agent phụ Haiku chỉ đọc (docs, grep, search). Agent phụ chỉ trả về kết luận, nên phiên chính không phải chứa cả tệp.
- Lịch chạy tự động: Sonnet, prompt ngắn và cố định, không hỏi advisor, không mở agent phụ, báo cáo tối đa 15 dòng.

### Khi làm việc
- Tìm (grep) trước, rồi chỉ đọc đoạn cần của tệp lớn. Sửa xong không đọc lại để kiểm.
- Việc chỉ mất vài lệnh thì tự làm, không mở agent phụ.
- Các lệnh không phụ thuộc nhau thì gửi chung một lượt.
- Trả lời ngắn, không nhắc lại điều đã chốt, không liệt kê phương án sẽ không làm.
- Hội thoại dài thì gõ `/compact`. Luật cần nhớ lâu thì ghi vào CLAUDE.md hoặc `docs/`. CLAUDE.md được nạp ở mọi lượt, nên giữ thật ngắn.
- Mỗi phiên một vai: một phiên marketing, một phiên vận hành lo mọi việc còn lại.
- Supabase `execute_sql` chỉ trả kết quả của câu cuối, nên mỗi câu SQL một lần gọi.
- Tệp nháp để trong scratchpad, không cho vào repo.

### Phút GitHub Actions
- Đẩy lên nhánh làm việc không tốn phút. Gom thay đổi thành ít PR. PR chỉ sửa tài liệu thì ghi `[skip ci]` ở commit đầu nhánh và ở commit merge.

### Riêng cho dự án game (kho này không có các tệp dưới đây)
- File `dist/index.html` gần 900 KB: không đọc cả tệp. Tìm bằng grep rồi đọc đoạn cần, hoặc sửa thẳng trong `build/`.
- Sau mỗi lần sửa: build (`cd build && python3 patch18.py`), rồi chạy `tests/t91.py`. Chỉ chạy bộ kiểm tra lớn (`tall.py`, `t51b.py`, `t62.py`) trước khi xuất bản.

## Kho GitHub đã tham khảo

| Kho | Là gì | Đã dùng vào việc gì |
|---|---|---|
| [nexu-io/opengame](https://github.com/nexu-io/opengame) | Bộ công cụ tạo game, có sổ tay "game feel" | Âm thanh nhiều lớp, combo tăng cao độ, rung, khựng hình khi sai, chữ nổi, nhạc nền, chấm sao cho mini-game. Chỉ học nguyên tắc, không chép code. |
| [vincetang222/ui-ux-pro-max-skill](https://github.com/vincetang222/ui-ux-pro-max-skill) | Bộ quy tắc chất lượng giao diện, xếp theo mức ưu tiên | Rà giao diện: nút chạm ≥ 44 px, tương phản ≥ 4,5:1, viền focus, bỏ emoji làm icon. |
| [vincetang222/taste-skill](https://github.com/vincetang222/taste-skill) | Hướng dẫn thẩm mỹ cho trang web (React/Tailwind) | Lấy nguyên tắc chung: một màu nhấn, một bộ icon, không lạm dụng hiệu ứng. |
| [vincetang222/andrej-karpathy-skills](https://github.com/vincetang222/andrej-karpathy-skills) | Quy tắc viết code | Sửa đúng chỗ cần sửa, làm đơn giản, đo trước và sau khi sửa. |
| [wrong-nebula/forma](https://github.com/wrong-nebula/forma) | Công cụ dựng mô hình 3D bằng câu lệnh, xuất .glb | Dựng 12 công trình biểu tượng (`models/*.forma`). Dùng bản npm `forma-3d`, không chạy code trong kho tải về. |

Khác (không phải GitHub): [MagicPath](https://magicpath.ai), canvas thiết kế giao diện bằng AI, xuất React. Có thể dùng để vẽ thử màn hình rồi chuyển phong cách vào game; không dán thẳng code React vào được.
