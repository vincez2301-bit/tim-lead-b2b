// Video YouTube nhẹ: trang chỉ có ảnh bìa + link; bấm mới tải iframe youtube-nocookie.
// Không có JS thì link mở YouTube như thường. Dùng chung cho Showreel và VideoCard (module chỉ chạy một lần mỗi trang).
for (const a of document.querySelectorAll<HTMLAnchorElement>("a[data-yt]")) {
  a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const p = new URLSearchParams({ autoplay: "1", rel: "0" });
    if (a.dataset.cc) {
      // Video tiếng Anh: bật phụ đề, ưu tiên tiếng Việt (YouTube tự dịch nếu có).
      p.set("cc_load_policy", "1");
      p.set("cc_lang_pref", a.dataset.cc);
      p.set("hl", a.dataset.cc);
    }
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?${p}`;
    f.title = a.dataset.title ?? "Video";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.className = a.dataset.frameClass ?? "yt-frame";
    a.replaceWith(f);
    f.focus();
  });
}
