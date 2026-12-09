# Website Epidemic Sound Việt Nam

Website giới thiệu Epidemic Sound cho khách hàng tại Việt Nam và nhận yêu cầu tư vấn. Spec: [specs/005-website-epidemic-sound-vn.md](../specs/005-website-epidemic-sound-vn.md).

- Astro xuất HTML tĩnh (`dist/`), không dùng adapter.
- `api/contact.js`: Vercel Function nhận form, gửi email qua Resend. Không lưu dữ liệu. Form có hai loại: tư vấn, hoặc thử nhạc (khách dán link video; máy chủ chỉ kiểm tra link http(s) và chép vào email, không tải link). Link `/lien-he/?loai=thu-nhac` chọn sẵn loại thử nhạc.
- `src/pages/llms.txt.ts`: bản tóm tắt cho trợ lý AI tại `/llms.txt`, sinh từ `site.ts` và `cases.ts`. Trang chủ có JSON-LD (`src/lib/jsonld.ts`), nhà cung cấp trỏ về epidemicsound.com.
- Không có script hay style nội tuyến, nên CSP trong `vercel.json` chỉ cần `'self'`. Video showreel chỉ tải từ `youtube-nocookie.com` khi người xem bấm.

## Chạy và kiểm tra

```bash
cd site && npm install
```

```bash
npm run dev      # http://localhost:4321 (form cần Vercel CLI: `vercel dev`)
```

```bash
npm test && npm run build
```

## Triển khai lên Vercel (một lần)

Website nằm ở nhánh riêng `website-es-vn`, không ở `main`.

1. Vercel → **Add New → Project** → chọn repo này. Màn hình import duyệt nhánh `main` (không có `site/`): nếu không chọn được Root Directory `site` thì cứ import, lần build đầu báo lỗi, bỏ qua.
2. Settings → Build and Deployment → **Root Directory** = `site`. Framework: Astro (tự nhận). Build: `npm run build`, Output: `dist`.
3. **Environment Variables** (Production và Preview):

   | Biến | Bắt buộc | Ghi chú |
   |---|---|---|
   | `RESEND_API_KEY` | có | Khoá API Resend (`re_...`). |
   | `CONTACT_TO` | có | Hộp thư nhận form. Nhiều địa chỉ: cách nhau bằng dấu phẩy. |
   | `CONTACT_FROM` | khi đã xác minh tên miền | Ví dụ `Epidemic Sound VN <no-reply@ten-mien.vn>`. Bỏ trống thì dùng `onboarding@resend.dev`. |
   | `PUBLIC_CONTACT_EMAIL` | không | Hiện nút "Gửi email" ở trang Liên hệ và trong chính sách bảo mật. |
   | `PUBLIC_ZALO` | không | Số Zalo, hiện nút "Nhắn Zalo". Bỏ trống thì ẩn. |
   | `PUBLIC_CREATOR_URL` | không | Link đăng ký cho nhà sáng tạo (có mã giới thiệu nếu có). Mặc định trang giá chính thức. |
   | `SITE_URL` | khi có tên miền | Ví dụ `https://ten-mien.vn`, dùng cho canonical, sitemap, ảnh chia sẻ. Bỏ trống thì dùng tên miền `*.vercel.app` của project. |
   | `CONTACT_DRY_RUN` | không | `1` để thử form mà không gửi email. |

   Các biến `PUBLIC_*` và `SITE_URL` được đưa vào lúc build: đổi xong phải **Redeploy**.
4. Settings → Environments → Production → **Branch Tracking** = `website-es-vn`.
5. Settings → Git → **Ignored Build Step** = "Only build production", để các lần push code Bigfish lên `main` hoặc `claude/**` không build website. Nếu commit Bigfish vẫn hiện dấu đỏ "Vercel" trên GitHub thì xem lại bước này.
6. Deployments → **Create Deployment** → nhập `website-es-vn`. Từ đó mỗi lần push nhánh này có thay đổi trong `site/` thì Vercel tự deploy.

### Lưu ý Resend

- Khi chưa xác minh tên miền, Resend chỉ gửi được (từ `onboarding@resend.dev`) tới **email chủ tài khoản Resend**. Vì vậy hoặc tạo tài khoản Resend bằng chính hộp thư nhận form, hoặc xác minh một tên miền (Resend → Domains) rồi đặt `CONTACT_FROM`.
- Gói miễn phí của Resend đủ cho lượng form dự kiến.

### Gắn tên miền chính thức

Vercel → Project → Settings → Domains → thêm tên miền, trỏ DNS theo hướng dẫn. Sau đó đặt `SITE_URL` và Redeploy.

## Sửa nội dung

- Trang: `src/pages/*.astro`. Số liệu, link chính thức: `src/data/site.ts`. Kết quả khách hàng và link showreel: `src/data/cases.ts` (chép đúng số liệu trong bài gốc).
- Chỉ dùng thông tin công khai trên epidemicsound.com; không đưa nội dung hợp đồng/MLA, tên khách hàng, số điện thoại vào repo (repo công khai).
- Văn phong và thuật ngữ: `docs/van-phong-tieng-viet.md` (áp dụng cho mọi chữ trên trang và bài blog).
- Ảnh minh hoạ: tài nguyên của Epidemic Sound hoặc tự vẽ (SVG), không dùng ảnh stock.
- Ảnh chia sẻ `public/og.png` (1200×630).
