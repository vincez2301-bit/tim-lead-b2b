// Chuyển động nhẹ: số liệu đếm lên; dải chữ chạy, ảnh trôi dừng khi khuất. Không làm hiện dần khi cuộn (gây giật, chữ hiện muộn).
// Không chạy khi người xem bật "giảm chuyển động" hoặc trình duyệt thiếu IntersectionObserver; khi đó trang hiện tĩnh như cũ.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion");
  const vh = window.innerHeight;

  // 1. Dải chữ chạy, ảnh trôi: dừng khi ra khỏi màn hình để máy đỡ phải vẽ liên tục.
  const loops = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle("idle", !e.isIntersecting);
  });
  document.querySelectorAll("[data-loop]").forEach((el) => loops.observe(el));

  // 2. Số liệu đếm lên khi cuộn tới (55.000+, 2,5 tỷ, 150 giờ...). Chữ gốc giữ nguyên trong HTML.
  const fmt = (n: number, dec: number) =>
    n.toLocaleString("vi-VN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const counters = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        counters.unobserve(e.target);
        const el = e.target as HTMLElement;
        const text = el.textContent ?? "";
        const m = /\d[\d.,]*/.exec(text);
        if (!m) continue;
        const raw = m[0].replace(/[.,]$/, "");
        const dec = raw.includes(",") ? raw.split(",")[1].length : 0;
        const value = Number(raw.replace(/\./g, "").replace(",", "."));
        if (!Number.isFinite(value) || value === 0) continue;
        const [pre, post] = [text.slice(0, m.index), text.slice(m.index + raw.length)];
        const t0 = performance.now();
        const dur = 1200;
        el.setAttribute("aria-label", text.trim());
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = p < 1 ? pre + fmt(value * eased, dec) + post : text;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll<HTMLElement>(".stats dd, .metric").forEach((el) => {
    if (el.getBoundingClientRect().top >= vh) counters.observe(el);
  });
}
