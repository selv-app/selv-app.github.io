// Scroll effects: the hero's sun sets behind the hills, and the phone beside the steps shows the
// screen for the step being read. Decorative only: without JavaScript, or with reduced motion,
// nothing moves and each step has its own picture.
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const layers = [...document.querySelectorAll("[data-depth]")];
  const steps = [...document.querySelectorAll("[data-step]")];
  const screens = [...document.querySelectorAll(".stage img")];
  let queued = false;

  // Each layer drifts by a share of how far its section has scrolled past the top of the window.
  function draw() {
    queued = false;
    const tops = layers.map((el) => el.parentElement.closest(".sky, .story").getBoundingClientRect().top);
    layers.forEach((el, i) => {
      el.style.transform = reduced.matches ? "" : `translate3d(0, ${(-tops[i] * Number(el.dataset.depth)).toFixed(1)}px, 0)`;
    });
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(draw);
  }

  function show(index) {
    steps.forEach((el, i) => el.classList.toggle("is-current", i === index));
    screens.forEach((el, i) => el.classList.toggle("is-active", i === index));
  }

  // The current step is the one crossing the middle of the window.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) show(steps.indexOf(entry.target));
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );

  function start() {
    document.documentElement.classList.toggle("pinned", !reduced.matches);
    draw();
  }

  show(0);
  steps.forEach((el) => observer.observe(el));
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  reduced.addEventListener("change", start);
  start();
})();
