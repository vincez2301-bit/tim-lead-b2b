# Website Epidemic Sound Việt Nam

Website giới thiệu Epidemic Sound cho khách hàng tại Việt Nam. Khách liên hệ thẳng qua email (soạn sẵn tiêu đề, nội dung) hoặc Zalo; website không có form, không lưu dữ liệu. Spec: [specs/005-website-epidemic-sound-vn.md](../specs/005-website-epidemic-sound-vn.md).

- Astro xuất HTML tĩnh (`dist/`), không dùng adapter.
- Trang Liên hệ (`/lien-he/`): nút "Gửi email tư vấn" và "Gửi link video" (thử nhạc, `/lien-he/#thu-nhac`) mở ứng dụng email với tiêu đề, nội dung gợi ý; nút "Nhắn Zalo" khi có `PUBLIC_ZALO`.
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
npm run build
```

## Triển khai lên Vercel (một lần)

Website nằm ở nhánh riêng `website-es-vn`, không ở `main`.

1. Vercel → **Add New → Project** → chọn repo này. Màn hình import duyệt nhánh `main` (không có `site/`): nếu không chọn được Root Directory `site` thì cứ import, lần build đầu báo lỗi, bỏ qua.
2. Settings → Build and Deployment → **Root Directory** = `site`. Framework: Astro (tự nhận). Build: `npm run build`, Output: `dist`.
3. **Environment Variables**: không bắt buộc. Chỉ thêm khi cần:

   | Biến | Ghi chú |
   |---|---|
   | `PUBLIC_CONTACT_EMAIL` | Email nhận liên hệ. Mặc định `viet@epidemicsound.com.sg`. |
   | `PUBLIC_ZALO` | Số Zalo, hiện nút "Nhắn Zalo". Bỏ trống thì ẩn. |
   | `PUBLIC_CREATOR_URL` | Link đăng ký cho nhà sáng tạo (có mã giới thiệu nếu có). Mặc định trang giá chính thức. |
   | `SITE_URL` | Khi có tên miền, ví dụ `https://ten-mien.vn`, dùng cho canonical, sitemap, ảnh chia sẻ. Bỏ trống thì dùng tên miền `*.vercel.app` của project. |

   Các biến này được đưa vào lúc build: đổi xong phải **Redeploy**.
4. Settings → Environments → Production → **Branch Tracking** = `website-es-vn`.
5. Settings → Git → **Ignored Build Step** = "Only build production", để các lần push code Bigfish lên `main` hoặc `claude/**` không build website. Nếu commit Bigfish vẫn hiện dấu đỏ "Vercel" trên GitHub thì xem lại bước này.
6. Deployments → **Create Deployment** → nhập `website-es-vn`. Từ đó mỗi lần push nhánh này có thay đổi trong `site/` thì Vercel tự deploy.

### Gắn tên miền chính thức

Vercel → Project → Settings → Domains → thêm tên miền, trỏ DNS theo hướng dẫn. Sau đó đặt `SITE_URL` và Redeploy.

## Đo lường

- Lượt xem: Vercel Web Analytics (gói Hobby, không cookie, 50.000 lượt/tháng, xem lại được 1 tháng). Bật ở project Vercel `epidemic-sound-vn` > Analytics > Enable, rồi Redeploy. Xem số liệu ở tab Analytics.
- Nguồn khách: email gửi từ trang Liên hệ và chân trang có tiêu đề `Liên hệ Epidemic Sound (từ <tên trang>)`. Tìm "(từ" trong hộp thư để biết trang nào mang lại khách.

## Sửa nội dung

- Bài blog có `title` dài hơn 65 ký tự thì thêm `seoTitle` (tối đa 60 ký tự) cho Google. Cuối bài nên có link tới `/doanh-nghiep/` hoặc `/nha-sang-tao/`.
- Trang: `src/pages/*.astro`. Số liệu, link chính thức: `src/data/site.ts`. Kết quả khách hàng và link showreel: `src/data/cases.ts` (chép đúng số liệu trong bài gốc).
- Chỉ dùng thông tin công khai trên epidemicsound.com; không đưa nội dung hợp đồng/MLA, tên khách hàng, số điện thoại vào repo (repo công khai).
- Văn phong và thuật ngữ: `docs/van-phong-tieng-viet.md` (áp dụng cho mọi chữ trên trang và bài blog).
- Ảnh minh hoạ: tài nguyên của Epidemic Sound hoặc tự vẽ (SVG), không dùng ảnh stock.
- Ảnh chia sẻ `public/og.png` (1200×630).
