/* Animated SVG infographics: donut, radar, growth area line.
   Built into placeholders, animated on scroll-reveal. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  function el(name, attrs) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  var COLORS = {
    saffron: "#DD7A1C", maroon: "#8A2B3A", green: "#1E6B4E", gold: "#BC9A52", ink: "#75604F"
  };

  /* ---------- Donut: where Neeta teaches ---------- */
  function buildDonut(host) {
    var data = [
      { label: "Private & home tutoring", val: 38, color: COLORS.saffron },
      { label: "Schools & pre-schools", val: 27, color: COLORS.maroon },
      { label: "Online worldwide", val: 20, color: COLORS.green },
      { label: "Coaching & institutes", val: 15, color: COLORS.gold }
    ];
    var size = 200, cx = size / 2, cy = size / 2, r = 74, sw = 22;
    var C = 2 * Math.PI * r;
    var svg = el("svg", { viewBox: "0 0 " + size + " " + size, class: "chart-svg donut-svg", role: "img", "aria-label": "Teaching settings breakdown" });
    svg.appendChild(el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: "rgba(188,154,82,0.18)", "stroke-width": sw }));
    var offset = 0;
    var arcs = [];
    data.forEach(function (d) {
      var len = (d.val / 100) * C;
      var arc = el("circle", {
        cx: cx, cy: cy, r: r, fill: "none", stroke: d.color, "stroke-width": sw,
        "stroke-linecap": "butt",
        "stroke-dasharray": len + " " + (C - len),
        "stroke-dashoffset": -offset,
        transform: "rotate(-90 " + cx + " " + cy + ")"
      });
      arc.style.opacity = "0";
      arc.style.transition = "opacity .5s ease, stroke-width .3s ease";
      arc.style.strokeDashoffset = C; // start hidden (draw effect)
      arc.dataset.target = -offset;
      arc.dataset.len = len;
      arcs.push(arc);
      svg.appendChild(arc);
      offset += len;
    });
    var center = el("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "donut-center-num" });
    center.textContent = "20+";
    var center2 = el("text", { x: cx, y: cy + 16, "text-anchor": "middle", class: "donut-center-sub" });
    center2.textContent = "years";
    svg.appendChild(center); svg.appendChild(center2);

    var legend = document.createElement("ul");
    legend.className = "chart-legend";
    data.forEach(function (d) {
      var li = document.createElement("li");
      li.innerHTML = '<span class="dot" style="background:' + d.color + '"></span>' +
        '<span class="lg-label">' + d.label + '</span><span class="lg-val">' + d.val + '%</span>';
      legend.appendChild(li);
    });
    host.appendChild(svg);
    host.appendChild(legend);

    host._animate = function () {
      arcs.forEach(function (arc, i) {
        setTimeout(function () {
          arc.style.opacity = "1";
          arc.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.22,1,.36,1), opacity .4s ease";
          // re-apply dasharray so the visible segment is len, then animate to position
          var len = parseFloat(arc.dataset.len);
          arc.setAttribute("stroke-dasharray", len + " " + (C - len));
          arc.style.strokeDashoffset = arc.dataset.target;
        }, 150 * i);
      });
    };
  }

  /* ---------- Radar: teaching strengths ---------- */
  function buildRadar(host) {
    var axes = ["Speaking", "Reading", "Writing", "Culture", "Confidence", "Values"];
    var vals = [0.96, 0.9, 0.88, 0.97, 0.94, 0.99];
    var size = 230, cx = size / 2, cy = size / 2, R = 82;
    var n = axes.length;
    var svg = el("svg", { viewBox: "0 0 " + size + " " + size, class: "chart-svg radar-svg", role: "img", "aria-label": "Teaching strengths radar" });
    function pt(i, rad) {
      var a = (i / n) * Math.PI * 2 - Math.PI / 2;
      return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
    }
    // grid rings
    [0.25, 0.5, 0.75, 1].forEach(function (g) {
      var pts = [];
      for (var i = 0; i < n; i++) { var p = pt(i, R * g); pts.push(p.join(",")); }
      svg.appendChild(el("polygon", { points: pts.join(" "), fill: "none", stroke: "rgba(188,154,82,0.22)", "stroke-width": 1 }));
    });
    // spokes + labels
    for (var i = 0; i < n; i++) {
      var p = pt(i, R);
      svg.appendChild(el("line", { x1: cx, y1: cy, x2: p[0], y2: p[1], stroke: "rgba(188,154,82,0.22)", "stroke-width": 1 }));
      var lp = pt(i, R + 16);
      var txt = el("text", { x: lp[0], y: lp[1] + 4, "text-anchor": "middle", class: "radar-axis" });
      txt.textContent = axes[i];
      svg.appendChild(txt);
    }
    // data polygon
    var dpts = [];
    for (var j = 0; j < n; j++) { var dp = pt(j, R * vals[j]); dpts.push(dp.join(",")); }
    var poly = el("polygon", { points: dpts.join(" "), fill: "rgba(221,122,28,0.18)", stroke: COLORS.saffron, "stroke-width": 2, "stroke-linejoin": "round" });
    poly.style.transformOrigin = cx + "px " + cy + "px";
    poly.style.transform = "scale(0)";
    poly.style.opacity = "0";
    poly.style.transition = "transform 1s cubic-bezier(.34,1.56,.64,1), opacity .6s ease";
    svg.appendChild(poly);
    // vertices
    var dots = [];
    for (var v = 0; v < n; v++) {
      var c = el("circle", { cx: pt(v, R * vals[v])[0], cy: pt(v, R * vals[v])[1], r: 3, fill: COLORS.maroon });
      c.style.opacity = "0";
      c.style.transition = "opacity .4s ease";
      dots.push(c); svg.appendChild(c);
    }
    host.appendChild(svg);
    host._animate = function () {
      poly.style.transform = "scale(1)";
      poly.style.opacity = "1";
      dots.forEach(function (d, i) { setTimeout(function () { d.style.opacity = "1"; }, 600 + i * 60); });
    };
  }

  /* ---------- Growth area line: reach over the years ---------- */
  function buildGrowth(host) {
    var pts = [
      { y: "'04", v: 8 }, { y: "'08", v: 22 }, { y: "'12", v: 40 },
      { y: "'16", v: 58 }, { y: "'20", v: 78 }, { y: "'26", v: 100 }
    ];
    var w = 320, h = 180, padL = 14, padR = 14, padT = 18, padB = 28;
    var iw = w - padL - padR, ih = h - padT - padB;
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, class: "chart-svg growth-svg", role: "img", "aria-label": "Teaching reach growing over the years" });
    // gradient
    var defs = el("defs", {});
    var grad = el("linearGradient", { id: "growthFill", x1: "0", y1: "0", x2: "0", y2: "1" });
    grad.appendChild(el("stop", { offset: "0", "stop-color": COLORS.saffron, "stop-opacity": "0.32" }));
    grad.appendChild(el("stop", { offset: "1", "stop-color": COLORS.saffron, "stop-opacity": "0" }));
    defs.appendChild(grad); svg.appendChild(defs);
    // baseline grid
    [0, 0.5, 1].forEach(function (g) {
      var yy = padT + ih * g;
      svg.appendChild(el("line", { x1: padL, y1: yy, x2: w - padR, y2: yy, stroke: "rgba(188,154,82,0.18)", "stroke-width": 1 }));
    });
    function X(i) { return padL + (i / (pts.length - 1)) * iw; }
    function Y(v) { return padT + ih - (v / 100) * ih; }
    var line = "", area = "";
    pts.forEach(function (p, i) {
      var x = X(i), y = Y(p.v);
      line += (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
    });
    area = line + "L" + X(pts.length - 1) + " " + (padT + ih) + " L" + padL + " " + (padT + ih) + " Z";
    var areaPath = el("path", { d: area, fill: "url(#growthFill)", opacity: "0" });
    areaPath.style.transition = "opacity 1s ease .5s";
    svg.appendChild(areaPath);
    var linePath = el("path", { d: line, fill: "none", stroke: COLORS.saffron, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" });
    var L = linePath.getTotalLength ? 0 : 0;
    svg.appendChild(linePath);
    // dots + labels
    var verts = [];
    pts.forEach(function (p, i) {
      var c = el("circle", { cx: X(i), cy: Y(p.v), r: 3.4, fill: "#fff", stroke: COLORS.maroon, "stroke-width": 2 });
      c.style.opacity = "0"; c.style.transition = "opacity .3s ease";
      verts.push(c); svg.appendChild(c);
      var lbl = el("text", { x: X(i), y: h - 9, "text-anchor": "middle", class: "growth-axis" });
      lbl.textContent = p.y; svg.appendChild(lbl);
    });
    host.appendChild(svg);
    host._animate = function () {
      var len = linePath.getTotalLength();
      linePath.style.strokeDasharray = len;
      linePath.style.strokeDashoffset = len;
      // force reflow
      linePath.getBoundingClientRect();
      linePath.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)";
      linePath.style.strokeDashoffset = "0";
      areaPath.style.opacity = "1";
      verts.forEach(function (c, i) { setTimeout(function () { c.style.opacity = "1"; }, 300 + i * 200); });
    };
  }

  /* ---------- Program mix donut ---------- */
  function buildProgmix(host) {
    var data = [
      { label: "Language & Scripture", val: 3, color: COLORS.maroon },
      { label: "Culture & Values", val: 3, color: COLORS.saffron },
      { label: "Wellness & Body", val: 2, color: COLORS.green },
      { label: "Global Access", val: 1, color: COLORS.gold }
    ];
    var total = 9;
    var size = 200, cx = size / 2, cy = size / 2, r = 74, sw = 22;
    var C = 2 * Math.PI * r;
    var svg = el("svg", { viewBox: "0 0 " + size + " " + size, class: "chart-svg donut-svg", role: "img", "aria-label": "Program mix by learning pillar" });
    svg.appendChild(el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: "rgba(188,154,82,0.18)", "stroke-width": sw }));
    var offset = 0, arcs = [];
    data.forEach(function (d) {
      var len = (d.val / total) * C;
      var arc = el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: d.color, "stroke-width": sw, transform: "rotate(-90 " + cx + " " + cy + ")" });
      arc.style.opacity = "0";
      arc.style.strokeDashoffset = C;
      arc.dataset.target = -offset;
      arc.dataset.len = len;
      arc.setAttribute("stroke-dasharray", len + " " + (C - len));
      arcs.push(arc);
      svg.appendChild(arc);
      offset += len;
    });
    var t1 = el("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "donut-center-num" }); t1.textContent = "9";
    var t2 = el("text", { x: cx, y: cy + 16, "text-anchor": "middle", class: "donut-center-sub" }); t2.textContent = "programs";
    svg.appendChild(t1); svg.appendChild(t2);
    var legend = document.createElement("ul"); legend.className = "chart-legend";
    data.forEach(function (d) {
      var li = document.createElement("li");
      li.innerHTML = '<span class="dot" style="background:' + d.color + '"></span><span class="lg-label">' + d.label + '</span><span class="lg-val">' + d.val + '</span>';
      legend.appendChild(li);
    });
    host.appendChild(svg); host.appendChild(legend);
    host._animate = function () {
      arcs.forEach(function (arc, i) {
        setTimeout(function () {
          arc.style.opacity = "1";
          arc.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.22,1,.36,1), opacity .4s ease";
          arc.style.strokeDashoffset = arc.dataset.target;
        }, 150 * i);
      });
    };
  }

  /* ---------- Age-group donut: who learns with Neeta ---------- */
  function buildAgeGroups(host) {
    var data = [
      { label: "Ages 6\u201310 \u00b7 Children", val: 38, color: COLORS.maroon },
      { label: "Ages 11\u201313 \u00b7 Pre-teens", val: 24, color: COLORS.saffron },
      { label: "Ages 3\u20135 \u00b7 Little ones", val: 22, color: COLORS.green },
      { label: "Ages 14\u201316 \u00b7 Teens", val: 16, color: COLORS.gold }
    ];
    var size = 200, cx = size / 2, cy = size / 2, r = 74, sw = 22;
    var C = 2 * Math.PI * r;
    var svg = el("svg", { viewBox: "0 0 " + size + " " + size, class: "chart-svg donut-svg", role: "img", "aria-label": "Students by age group" });
    svg.appendChild(el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: "rgba(188,154,82,0.18)", "stroke-width": sw }));
    var offset = 0, arcs = [];
    data.forEach(function (d) {
      var len = (d.val / 100) * C;
      var arc = el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: d.color, "stroke-width": sw, transform: "rotate(-90 " + cx + " " + cy + ")" });
      arc.style.opacity = "0";
      arc.style.strokeDashoffset = C;
      arc.dataset.target = -offset;
      arc.dataset.len = len;
      arc.setAttribute("stroke-dasharray", len + " " + (C - len));
      arcs.push(arc);
      svg.appendChild(arc);
      offset += len;
    });
    var t1 = el("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "donut-center-num" }); t1.textContent = "3\u201316";
    var t2 = el("text", { x: cx, y: cy + 16, "text-anchor": "middle", class: "donut-center-sub" }); t2.textContent = "age range";
    svg.appendChild(t1); svg.appendChild(t2);
    var legend = document.createElement("ul"); legend.className = "chart-legend";
    data.forEach(function (d) {
      var li = document.createElement("li");
      li.innerHTML = '<span class="dot" style="background:' + d.color + '"></span><span class="lg-label">' + d.label + '</span><span class="lg-val">' + d.val + '%</span>';
      legend.appendChild(li);
    });
    host.appendChild(svg); host.appendChild(legend);
    host._animate = function () {
      arcs.forEach(function (arc, i) {
        setTimeout(function () {
          arc.style.opacity = "1";
          arc.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.22,1,.36,1), opacity .4s ease";
          arc.style.strokeDashoffset = arc.dataset.target;
        }, 150 * i);
      });
    };
  }

  var builders = { donut: buildDonut, radar: buildRadar, growth: buildGrowth, progmix: buildProgmix, agegroups: buildAgeGroups };
  var hosts = document.querySelectorAll("[data-chart]");
  hosts.forEach(function (host) {
    var type = host.getAttribute("data-chart");
    if (builders[type]) builders[type](host);
  });

  function run(host) {
    if (host._done || !host._animate) return;
    host._done = true;
    host._animate();
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    hosts.forEach(function (h) { io.observe(h); });
    // Fallback: anything still pending after a beat (tiny viewports, etc.)
    setTimeout(function () {
      hosts.forEach(function (h) {
        var r = h.getBoundingClientRect();
        if (!h._done && r.top < window.innerHeight && r.bottom > 0) run(h);
      });
    }, 2200);
  } else {
    hosts.forEach(run);
  }
})();
