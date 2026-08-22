/* =============================================================
   Manish Kumar Verma — Portfolio
   Vanilla JS: mobile nav, scroll-spy, scroll-reveal, count-up stats.
   No build step, no dependencies — edit freely.
   ============================================================= */

(function () {
  "use strict";

  /* ---- footer year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- mobile nav toggle ---- */
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- respect reduced motion preference ---- */
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---- count-up stats ---- */
  var statEls = document.querySelectorAll("[data-stat]");

  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-value"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var numEl = el.querySelector(".stat-num");
    if (!numEl) return;

    if (prefersReducedMotion) {
      numEl.textContent = target + suffix;
      return;
    }

    var duration = 900;
    var start = null;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      var current = Math.round(eased * target);
      numEl.textContent = current + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        numEl.textContent = target + suffix;
      }
    }

    window.requestAnimationFrame(step);
  }

  if (statEls.length) {
    if (!("IntersectionObserver" in window)) {
      statEls.forEach(animateCount);
    } else {
      var statObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      statEls.forEach(function (el) { statObserver.observe(el); });
    }
  }

  /* ---- scroll-spy: highlight the current section in the nav ---- */
  var sectionIds = ["top", "impact", "experience", "skills", "awards", "education", "contact"];
  var sections = sectionIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navAnchors = navLinks
    ? Array.prototype.slice.call(navLinks.querySelectorAll("a[href^='#']"))
    : [];

  function setActiveLink(id) {
    navAnchors.forEach(function (a) {
      var isMatch = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", isMatch);
      if (isMatch) {
        a.setAttribute("aria-current", "true");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  if (sections.length && navAnchors.length && "IntersectionObserver" in window) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (el) { spyObserver.observe(el); });
  }
})();
