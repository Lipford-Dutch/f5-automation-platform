/* f5-automation-platform landing page — progressive enhancement only.
   No build step, no dependencies; safe for static GitHub Pages hosting. */
(function () {
  "use strict";

  // Theme preference (defaults to dark to harmonize with f5-upgrade-site & MkDocs slate).
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var storageKey = "f5-platform-theme";

  var applyTheme = function (theme) {
    root.setAttribute("data-theme", theme);
    if (toggle) {
      var icon = toggle.querySelector(".theme-icon");
      if (icon) {
        icon.textContent = theme === "dark" ? "\u2600" : "\u263E";
      }
      toggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  };

  var saved = null;
  try {
    saved = window.localStorage.getItem(storageKey);
  } catch (e) {
    saved = null;
  }
  applyTheme(saved === "light" ? "light" : "dark");

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch (e) {
        // Ignore storage errors in restricted contexts.
      }
    });
  }

  // Sticky-nav border on scroll.
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll-reveal via IntersectionObserver (graceful fallback if unsupported).
  var reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
  );
  reveals.forEach(function (el) {
    io.observe(el);
  });
})();
