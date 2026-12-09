// Website Epidemic Sound Việt Nam — trang tĩnh. Form liên hệ là hàm Vercel riêng ở api/contact.js.
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  // Tên miền chính thức: đặt SITE_URL trên Vercel. Chưa có thì dùng tên miền *.vercel.app.
  site: process.env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:4321"),
  trailingSlash: "ignore",
  integrations: [sitemap({ filter: (page) => !page.includes("/lien-he/da-gui") })],
  // Không chèn CSS/JS nội tuyến để CSP chỉ cần 'self'.
  build: { inlineStylesheets: "never", format: "directory" },
  vite: { build: { assetsInlineLimit: 0 } },
});
