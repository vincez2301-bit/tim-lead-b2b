// Nút "Tạm dừng" cho nền động (video, ảnh trôi). Nút nằm trong khối có [data-anim];
// bấm thì thêm/bỏ lớp .paused cho khối đó, có video thì dừng/phát video.
for (const btn of document.querySelectorAll<HTMLButtonElement>("[data-pause]")) {
  const box = btn.closest<HTMLElement>("[data-anim]");
  if (!box) continue;
  btn.addEventListener("click", () => {
    const paused = box.classList.toggle("paused");
    btn.textContent = paused ? "Chạy tiếp" : "Tạm dừng";
    const video = box.querySelector("video");
    if (video) {
      if (paused) video.pause();
      else video.play().catch(() => {});
    }
  });
}
