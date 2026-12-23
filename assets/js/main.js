/**
 * Likith Gowda — Personal Portfolio Scripts (v2)
 * Zero dependencies · Strict CSP safe · No dynamic HTML insertion
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  var header = document.getElementById("site-header");
  var progressEl = document.getElementById("scroll-progress");
  var menuToggle = document.getElementById("menu-toggle");
  var siteNav = document.getElementById("site-nav");
  var navBackdrop = document.getElementById("nav-backdrop");
  var navLinks = siteNav ? Array.prototype.slice.call(siteNav.querySelectorAll(".nav-link")) : [];
  var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation drawer with backdrop & scroll lock
  function setMenuState(open) {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-locked", open);
    if (navBackdrop) {
      navBackdrop.classList.toggle("is-visible", open);
    }
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuState(false);
      });
    });

    if (navBackdrop) {
      navBackdrop.addEventListener("click", function () {
        setMenuState(false);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuState(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) {
        setMenuState(false);
      }
    });
  }

  // Graceful portrait image fallback if portrait files are ever removed
  var portraitImg = document.getElementById("portrait-img");
  if (portraitImg) {
    portraitImg.addEventListener("error", function () {
      var fallback = portraitImg.getAttribute("data-fallback");
      if (!fallback || portraitImg.getAttribute("src") === fallback) return;
      var parent = portraitImg.parentElement;
      if (parent && parent.tagName === "PICTURE") {
        Array.prototype.slice.call(parent.querySelectorAll("source")).forEach(function (s) {
          s.remove();
        });
      }
      portraitImg.setAttribute("src", fallback);
    });
  }

  // Header elevation & reading progress hairline
  var ticking = false;
  function updateScrollUI() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }
    if (progressEl && !prefersReducedMotion) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      progressEl.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  // Active section scroll-spy for navigation clarity
  if ("IntersectionObserver" in window && navLinks.length > 0) {
    var sectionMap = {};
    navLinks.forEach(function (link) {
      var hash = link.getAttribute("href");
      if (hash && hash.charAt(0) === "#") {
        var sec = document.getElementById(hash.slice(1));
        if (sec) sectionMap[sec.id] = link;
      }
    });

    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && sectionMap[entry.target.id]) {
            navLinks.forEach(function (l) {
              l.removeAttribute("aria-current");
            });
            sectionMap[entry.target.id].setAttribute("aria-current", "true");
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    Object.keys(sectionMap).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spyObserver.observe(el);
    });
  }

  // Subtle editorial reveal (respects reduced motion)
  var revealElements = document.querySelectorAll("[data-reveal]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  // Keep copyright year current
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    var yr = new Date().getFullYear();
    if (yr >= 2026) yearEl.textContent = String(yr);
  }
})();
