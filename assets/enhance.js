/* Home hero: auto-sliding background + headline (pauses on hover/focus, honours reduced motion) */
(function () {
  var h = document.getElementById("hero");
  if (!h) return;
  var bgs = [].slice.call(h.querySelectorAll(".hero-bg img")),
    sl = [].slice.call(h.querySelectorAll(".hero-slide")),
    dots = [].slice.call(h.querySelectorAll(".hero-dots button")),
    i = 0,
    timer = null,
    DELAY = 6000,
    reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(n) {
    i = (n + sl.length) % sl.length;
    bgs.forEach(function (b, k) {
      b.classList.toggle("on", k === i);
    });
    sl.forEach(function (s, k) {
      s.classList.toggle("on", k === i);
      s.setAttribute("aria-hidden", k === i ? "false" : "true");
    });
    dots.forEach(function (d, k) {
      d.setAttribute("aria-selected", k === i ? "true" : "false");
    });
  }
  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }
  function start() {
    if (reduce || timer) return;
    timer = setInterval(function () {
      show(i + 1);
    }, DELAY);
  }
  dots.forEach(function (d, k) {
    d.addEventListener("click", function () {
      show(k);
      stop();
      start();
    });
  });
  h.addEventListener("mouseenter", stop);
  h.addEventListener("mouseleave", start);
  h.addEventListener("focusin", stop);
  h.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", function () {
    document.hidden ? stop() : start();
  });
  var x0 = null;
  h.addEventListener(
    "touchstart",
    function (e) {
      x0 = e.touches[0].clientX;
    },
    { passive: true },
  );
  h.addEventListener(
    "touchend",
    function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) {
        show(i + (dx < 0 ? 1 : -1));
        stop();
        start();
      }
    },
    { passive: true },
  );
  show(0);
  start();
})();
