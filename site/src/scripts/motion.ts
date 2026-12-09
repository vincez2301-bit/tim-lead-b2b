// Chuyển động nhẹ: hiện dần khi cuộn, số liệu đếm lên.
// Không chạy khi người xem bật "giảm chuyển động" hoặc trình duyệt thiếu IntersectionObserver; khi đó trang hiện tĩnh như cũ.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion");
  const vh = window.innerHeight;

  // 1. Hiện dần khi cuộn: con trực tiếp của .wrap (trừ khối đầu trang); lưới/danh sách thì hiện từng ô.
  const targets: HTMLElement[] = [];
  for (const el of document.querySelectorAll<HTMLElement>("main section:not(.hero) .wrap > *")) {
    const d = getComputedStyle(el).display;
    const list = /^(UL|OL|DL)$/.test(el.tagName) || d.includes("grid");
    const kids = list && el.children.length >= 2 ? [...el.children] as HTMLElement[] : [el];
    kids.forEach((k, i) => {
      if (k.getBoundingClientRect().top < vh) return; // đang trong màn hình lúc tải: để yên, không nháy
      k.classList.add("rv");
      k.style.setProperty("--d", `${Math.min(i, 5) * 80}ms`);
      targets.push(k);
    });
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  targets.forEach((t) => io.observe(t));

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
