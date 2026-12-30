// Papers slideshow: moves on every 6 seconds until the visitor takes over.
(() => {
  const SECONDS = 6;
  const box = document.querySelector(".papers");
  const slides = box.querySelector(".slides");
  const dots = [...box.querySelectorAll(".dots button")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = false;

  const current = () => Math.round(slides.scrollLeft / slides.clientWidth);
  const show = (i) =>
    slides.scrollTo({ left: i * slides.clientWidth, behavior: calm ? "auto" : "smooth" });

  slides.addEventListener("scroll", () => {
    dots.forEach((dot, i) =>
      i === current() ? dot.setAttribute("aria-current", "true") : dot.removeAttribute("aria-current"));
  }, { passive: true });

  const timer = calm ? null : setInterval(() => {
    if (!paused && !document.hidden) show((current() + 1) % dots.length);
  }, SECONDS * 1000);
  const stop = () => clearInterval(timer);

  dots.forEach((dot, i) => dot.addEventListener("click", () => { stop(); show(i); }));
  ["pointerdown", "wheel", "keydown"].forEach((e) => slides.addEventListener(e, stop, { passive: true }));
  box.addEventListener("mouseenter", () => { paused = true; });
  box.addEventListener("mouseleave", () => { paused = false; });
  box.addEventListener("focusin", stop);
})();
