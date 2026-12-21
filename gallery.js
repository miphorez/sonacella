for (const gallery of document.querySelectorAll("[data-gallery]")) {
  const slides = Array.from(gallery.querySelectorAll("[data-caption]"));
  const caption = gallery.querySelector("[data-caption-live]");
  const credit = gallery.querySelector("[data-credit-live]");
  const watchLink = gallery.querySelector("[data-watch-live]");
  let current = 0;

  function showSlide(index) {
    for (const frame of slides[current].querySelectorAll("[data-video]")) {
      frame.dispatchEvent(new Event("stop-video"));
    }
    slides[current].classList.remove("is-current");
    slides[current].inert = true;
    current = (index + slides.length) % slides.length;
    slides[current].inert = false;
    slides[current].classList.add("is-current");
    caption.textContent = `${slides[current].dataset.caption} · ${current + 1}/${slides.length}`;
    if (credit) credit.hidden = !slides[current].hasAttribute("data-show-credit");
    if (watchLink) {
      watchLink.href = slides[current].dataset.watchUrl;
    }
  }

  for (const button of gallery.querySelectorAll("[data-step]")) {
    button.hidden = false;
    button.addEventListener("click", () => showSlide(current + Number(button.dataset.step)));
  }
  if (gallery.hasAttribute("data-guide")) {
    let start = null;
    gallery.addEventListener("touchstart", (event) => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    gallery.addEventListener("touchcancel", () => { start = null; }, { passive: true });
    gallery.addEventListener("touchend", (event) => {
      if (!start) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        showSlide(current + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
    gallery.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const index = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1 }[event.key];
      if (index === undefined) return;
      event.preventDefault();
      const refocus = slides[current].contains(document.activeElement);
      showSlide(index);
      if (refocus) slides[current].focus({ preventScroll: true });
    });
    gallery.classList.add("ready");
  }
  showSlide(current);
}
