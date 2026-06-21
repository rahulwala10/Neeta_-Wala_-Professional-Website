/* Extra interactions: mandala artefacts, radial gauges, timeline scroll fill */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";
  function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function motionOff() { return document.documentElement.getAttribute("data-motion") === "off"; }

  /* ---------- Build mandala artefacts ---------- */
  function buildMandala(host) {
    var stroke = host.getAttribute("data-stroke") || "#BC9A52";
    var svg = el("svg", { viewBox: "0 0 200 200", "aria-hidden": "true" });
    var g = el("g", { fill: "none", stroke: stroke, "stroke-width": "0.8" });
    [94, 78, 60, 42].forEach(function (r) { g.appendChild(el("circle", { cx: 100, cy: 100, r: r })); });
    // petals (rotated ellipses)
    var petals = 12;
    for (var i = 0; i < petals; i++) {
      var a = (i / petals) * 360;
      var p = el("ellipse", { cx: 100, cy: 47, rx: 7, ry: 22, transform: "rotate(" + a + " 100 100)" });
      g.appendChild(p);
    }
    // outer dots
    var dots = 36;
    for (var j = 0; j < dots; j++) {
      var ang = (j / dots) * Math.PI * 2;
      g.appendChild(el("circle", { cx: 100 + Math.cos(ang) * 94, cy: 100 + Math.sin(ang) * 94, r: 1.1, fill: stroke, stroke: "none" }));
    }
    svg.appendChild(g);
    host.appendChild(svg);
  }
  document.querySelectorAll(".artefact").forEach(buildMandala);

  /* ---------- Radial gauges ---------- */
  function countUp(elm, target, suffix, dur) {
    if (reduce || motionOff()) { elm.textContent = target + (suffix || ""); return; }
    var start = null;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / (dur || 1500), 1);
      var e = 1 - Math.pow(1 - p, 3);
      elm.textContent = Math.round(target * e) + (suffix || "");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var gauges = document.querySelectorAll(".gauge");
  gauges.forEach(function (g) {
    var val = parseFloat(g.getAttribute("data-val") || "100");
    var color = g.getAttribute("data-color") || "#DD7A1C";
    var r = 50, C = 2 * Math.PI * r, len = val / 100 * C;
    var svg = el("svg", { viewBox: "0 0 116 116", class: "gauge-svg" });
    svg.appendChild(el("circle", { cx: 58, cy: 58, r: r, fill: "none", stroke: "rgba(188,154,82,0.22)", "stroke-width": 9 }));
    var arc = el("circle", { cx: 58, cy: 58, r: r, fill: "none", stroke: color, "stroke-width": 9, "stroke-linecap": "round", transform: "rotate(-90 58 58)" });
    arc.setAttribute("stroke-dasharray", C);
    arc.style.strokeDashoffset = reduce || motionOff() ? (C - len) : C;
    arc.style.transition = "stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1)";
    svg.appendChild(arc);
    g.insertBefore(svg, g.firstChild);
    g._run = function () {
      arc.style.strokeDashoffset = C - len;
      var num = g.querySelector(".gauge-num");
      if (num) countUp(num, parseFloat(g.getAttribute("data-num") || "0"), g.getAttribute("data-suffix") || "");
    };
  });
  if ("IntersectionObserver" in window) {
    var go = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting && e.target._run) { e.target._run(); go.unobserve(e.target); } });
    }, { threshold: 0.3 });
    gauges.forEach(function (g) { go.observe(g); });
    setTimeout(function () {
      gauges.forEach(function (g) { var r = g.getBoundingClientRect(); if (g._run && r.top < innerHeight && r.bottom > 0 && !g._done) { g._done = true; g._run(); } });
    }, 1800);
  } else {
    gauges.forEach(function (g) { if (g._run) g._run(); });
  }

  /* ---------- Timeline scroll-linked progress ---------- */
  var tl = document.querySelector(".timeline");
  if (tl) {
    var fill = document.createElement("div");
    fill.className = "tl-progress";
    tl.appendChild(fill);
    var items = tl.querySelectorAll(".tl-item");
    function onScroll() {
      var rect = tl.getBoundingClientRect();
      var anchor = window.innerHeight * 0.55;
      var prog = (anchor - rect.top) / rect.height;
      prog = Math.max(0, Math.min(1, prog));
      fill.style.height = (prog * 100) + "%";
      var fillBottom = rect.top + rect.height * prog;
      items.forEach(function (it) {
        var d = it.querySelector(".tl-dot");
        var dr = d.getBoundingClientRect();
        it.classList.toggle("tl-reached", dr.top <= fillBottom + 4);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }
})();
