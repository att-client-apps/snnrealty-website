/* SNN Realty - page behaviour: header, scroll reveal, counters, hero slideshow, property filter. */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header: transparent over the hero, solid once the page scrolls. */
  const header = document.querySelector(".hdr[data-overlay]");
  if (header) {
    const update = () => header.classList.toggle("is-solid", window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* Run a callback once per element when it first enters the viewport. */
  function onceVisible(elements, callback, threshold) {
    if (!("IntersectionObserver" in window)) {
      elements.forEach(callback);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          callback(entry.target);
        });
      },
      { threshold: threshold, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
  }

  /* Scroll reveal (starts after the launch intro, when one is playing). */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const startReveal = () => {
    if (reduceMotion) revealItems.forEach((el) => el.classList.add("in"));
    else onceVisible(revealItems, (el) => el.classList.add("in"), 0.12);
  };
  if (document.documentElement.classList.contains("intro-on"))
    window.addEventListener("snn:intro-done", startReveal, { once: true });
  else startReveal();

  /* Count-up numbers: <span data-count="8.52" data-decimals="2" data-suffix="%">. */
  function countUp(el) {
    const end = parseFloat(el.dataset.count);
    const decimals = Number(el.dataset.decimals) || 0;
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const duration = 1400;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = end * (1 - Math.pow(1 - progress, 3));
      el.textContent = prefix + value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (!reduceMotion)
    onceVisible(Array.from(document.querySelectorAll("[data-count]")), countUp, 0.5);

  /* Hero background slideshow (pauses on hover/focus and when the tab is hidden). */
  const hero = document.getElementById("hero");
  if (hero) {
    const slides = Array.from(hero.querySelectorAll(".hero-bg img"));
    const dots = Array.from(hero.querySelectorAll(".hero-dots button"));
    const DELAY = 6500;
    let current = 0;
    let timer = null;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((img, i) => img.classList.toggle("on", i === current));
      dots.forEach((dot, i) => dot.setAttribute("aria-selected", i === current ? "true" : "false"));
    };
    const stop = () => {
      clearInterval(timer);
      timer = null;
    };
    const start = () => {
      if (reduceMotion || timer) return;
      timer = setInterval(() => show(current + 1), DELAY);
    };

    dots.forEach((dot, i) =>
      dot.addEventListener("click", () => {
        show(i);
        stop();
        start();
      }),
    );
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", start);
    hero.addEventListener("focusin", stop);
    hero.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    show(0);
    start();
  }

  /* Home page property filter: chips show up to 6 matching cards. */
  const chips = Array.from(document.querySelectorAll("[data-filter]"));
  const cards = Array.from(document.querySelectorAll("[data-card]"));
  const more = document.querySelector("[data-more]");
  if (chips.length && cards.length) {
    const LIMIT = 6;
    const apply = (filter) => {
      let shown = 0;
      let total = 0;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.cat === filter;
        if (match) total++;
        const visible = match && shown < LIMIT;
        if (visible) shown++;
        card.classList.toggle("hidden", !visible);
      });
      chips.forEach((chip) => {
        const active = chip.dataset.filter === filter;
        chip.setAttribute("aria-pressed", active ? "true" : "false");
        chip.classList.toggle("bg-primary", active);
        chip.classList.toggle("text-white", active);
      });
      if (more) {
        more.querySelector("[data-more-label]").textContent =
          `View all ${total} ${total === 1 ? "property" : "properties"}`;
        more.setAttribute(
          "href",
          filter === "all" ? "properties.html" : `properties.html#${filter}`,
        );
      }
    };
    chips.forEach((chip) => chip.addEventListener("click", () => apply(chip.dataset.filter)));
    apply("all");
  }

  /* Scroll progress bar + back-to-top button (every page). */
  const progress = document.createElement("div");
  progress.id = "progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);
  const toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
  toTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }),
  );
  const tools = document.createElement("aside");
  tools.setAttribute("aria-label", "Page tools");
  tools.className = "contents";
  tools.appendChild(toTop);
  document.body.appendChild(tools);
  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    toTop.classList.toggle("show", window.scrollY > 900);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
