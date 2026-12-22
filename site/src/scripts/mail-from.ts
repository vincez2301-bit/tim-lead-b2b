// Trang Liên hệ: thêm tên trang khách vừa xem (cùng website) vào tiêu đề email, để biết trang nào mang lại khách.
export function mailFrom(): void {
  let path = "";
  try {
    const r = new URL(document.referrer);
    if (r.origin === location.origin && r.pathname !== location.pathname) path = r.pathname;
  } catch {
    return; // vào thẳng trang Liên hệ: giữ tiêu đề mặc định
  }
  if (!path) return;
  let names: Record<string, string> = {};
  try {
    names = JSON.parse(document.getElementById("ten-trang")?.textContent || "{}");
  } catch {
    /* giữ tên trống */
  }
  const label = names[path] ?? (path.startsWith("/blog/") ? "Blog" : path);
  const subject = encodeURIComponent(`Liên hệ Epidemic Sound (từ ${label})`);
  document.querySelectorAll<HTMLAnchorElement>("a[data-mail]").forEach((a) => {
    a.href = `mailto:${a.dataset.mail}?subject=${subject}`;
  });
}
