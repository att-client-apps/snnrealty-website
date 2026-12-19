/* SNN Realty - launch intro + Contact page 3D logo.
   The Three.js bundle (assets/logo3d.js) is loaded only when it is needed:
   - the intro plays once per browser session, on the first page that is opened;
   - the interactive 3D logo runs on the Contact page (element #hero3d). */
(function () {
  "use strict";

  var root = document.documentElement;
  var intro = document.getElementById("intro");
  var stage = document.getElementById("hero3d");
  var bundle = null;

  function loadBundle() {
    if (!bundle) {
      bundle = new Promise(function (resolve, reject) {
        var script = document.createElement("script");
        script.src = "assets/logo3d.js";
        script.onload = function () {
          resolve(window.SNNLogo3D);
        };
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    return bundle;
  }

  /* ----- launch intro ----- */
  if (intro && root.classList.contains("intro-on")) {
    var handle = null;
    var done = false;

    var finish = function () {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem("snn_intro", "1");
      } catch (err) {
        /* private mode: the intro will simply play again next time */
      }
      intro.classList.add("is-done");
      setTimeout(function () {
        root.classList.remove("intro-on");
        if (handle) handle.stop();
        window.dispatchEvent(new Event("snn:intro-done"));
      }, 650);
    };

    document.getElementById("intro-skip").addEventListener("click", finish);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") finish();
    });

    // No WebGL (or the bundle failed): show the static logo gently, then continue.
    var fallback = function () {
      var img = intro.querySelector(".intro-static");
      if (img && img.dataset.src) img.src = img.dataset.src;
      intro.classList.add("is-fallback");
      setTimeout(finish, 2000);
    };

    loadBundle()
      .then(function (lib) {
        if (done) return;
        if (!lib.supported()) {
          fallback();
          return;
        }
        handle = lib.intro(document.getElementById("intro-canvas"), {
          onReady: function () {
            intro.classList.add("is-live");
          },
          onFinish: finish,
        });
      })
      .catch(function () {
        if (!done) fallback();
      });

    // never keep visitors waiting on a slow connection
    setTimeout(function () {
      if (!handle) finish();
    }, 4000);
    setTimeout(finish, 9000);
  }

  /* ----- Contact page: interactive 3D logo ----- */
  if (stage) {
    var startStage = function () {
      loadBundle()
        .then(function (lib) {
          if (!lib.supported()) return;
          lib.hero(stage.querySelector("canvas"), {
            onReady: function () {
              stage.classList.add("is-live");
            },
            onSlow: function () {
              stage.classList.remove("is-live"); // slow device: show the static logo instead
            },
          });
        })
        .catch(function () {
          /* the static logo stays visible */
        });
    };
    if (root.classList.contains("intro-on"))
      window.addEventListener("snn:intro-done", startStage, { once: true });
    else startStage();
  }
})();
