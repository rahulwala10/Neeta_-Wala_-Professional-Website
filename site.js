/* Neeta Wala — site interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var WA_NUMBER = "919769974457";

  /* ---------- Header + scroll progress ---------- */
  var header = document.querySelector(".site-header");
  var progress = document.querySelector(".scroll-progress");
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".mobile-menu");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.classList.toggle("is-open", open);
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"));
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          ro.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Active nav link ---------- */
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  if ("IntersectionObserver" in window && navLinks.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { so.observe(s); });
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count") || "0");
    var dur = 1800;
    var start = null;
    function frame(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(frame);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.getAttribute("data-motion") === "off") {
      el.textContent = String(target);
      return;
    }
    requestAnimationFrame(frame);
  }
  var countEls = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animateCount(e.target);
          co.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    countEls.forEach(function (el) { co.observe(el); });
  } else {
    countEls.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
  }

  /* ---------- Impact bars ---------- */
  var bars = document.querySelector(".impact-bars");
  if (bars && "IntersectionObserver" in window) {
    var bo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          bars.classList.add("in");
          bo.unobserve(bars);
        }
      });
    }, { threshold: 0.4 });
    bo.observe(bars);
  } else if (bars) {
    bars.classList.add("in");
  }

  /* ---------- Expandable cards (languages + programs) ---------- */
  document.querySelectorAll("[data-accordion]").forEach(function (group) {
    var cards = group.querySelectorAll("[data-card]");
    function bodyOf(c) { return c.querySelector(".lang-body, .program-body"); }
    function close(c) {
      c.classList.remove("is-open");
      var b = c.querySelector("button");
      if (b) b.setAttribute("aria-expanded", "false");
      var bd = bodyOf(c);
      if (bd) bd.style.setProperty("max-height", "0px", "important");
    }
    function open(c) {
      c.classList.add("is-open");
      var b = c.querySelector("button");
      if (b) b.setAttribute("aria-expanded", "true");
      var bd = bodyOf(c);
      if (bd) bd.style.setProperty("max-height", bd.scrollHeight + "px", "important");
    }
    cards.forEach(function (card) {
      var head = card.querySelector("button");
      if (!head) return;
      var bd = bodyOf(card);
      if (bd) bd.style.setProperty("max-height", "0px", "important");
      head.addEventListener("click", function () {
        var willOpen = !card.classList.contains("is-open");
        cards.forEach(close);
        if (willOpen) open(card);
      });
    });
    window.addEventListener("resize", function () {
      cards.forEach(function (c) {
        if (c.classList.contains("is-open")) {
          var bd = bodyOf(c);
          if (bd) bd.style.setProperty("max-height", bd.scrollHeight + "px", "important");
        }
      });
    });
  });

  /* ---------- Testimonial carousel ---------- */
  var track = document.querySelector(".testi-track");
  if (track) {
    var slides = track.children.length;
    var idx = 0;
    var dotsWrap = document.querySelector(".testi-dots");
    var dots = [];
    for (var i = 0; i < slides; i++) {
      var d = document.createElement("button");
      d.className = "testi-dot" + (i === 0 ? " is-active" : "");
      d.setAttribute("aria-label", "Testimonial " + (i + 1));
      (function (n) {
        d.addEventListener("click", function () { go(n, true); });
      })(i);
      dotsWrap.appendChild(d);
      dots.push(d);
    }
    var timer = null;
    function go(n, manual) {
      idx = (n + slides) % slides;
      track.style.transform = "translateX(-" + idx * 100 + "%)";
      dots.forEach(function (d, j) { d.classList.toggle("is-active", j === idx); });
      if (manual) restart();
    }
    function restart() {
      if (timer) clearInterval(timer);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(function () { go(idx + 1); }, 6500);
    }
    document.querySelector(".testi-prev").addEventListener("click", function () { go(idx - 1, true); });
    document.querySelector(".testi-next").addEventListener("click", function () { go(idx + 1, true); });
    var wrap = document.querySelector(".testi-wrap");
    wrap.addEventListener("mouseenter", function () { if (timer) clearInterval(timer); });
    wrap.addEventListener("mouseleave", restart);
    /* swipe */
    var x0 = null;
    wrap.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    wrap.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1), true);
      x0 = null;
    }, { passive: true });
    restart();
  }

  /* ---------- Subtle hero parallax ---------- */
  var heroFig = document.querySelector(".hero-figure");
  var glyphs = document.querySelectorAll(".hero .float-glyph");
  if (heroFig && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("scroll", function () {
      if (document.documentElement.getAttribute("data-motion") === "off") return;
      var y = window.scrollY;
      if (y < 900) {
        heroFig.style.transform = "translateY(" + y * 0.06 + "px)";
        glyphs.forEach(function (g, i) {
          g.style.marginTop = y * (0.03 + i * 0.015) + "px";
        });
      }
    }, { passive: true });
  }
})();
