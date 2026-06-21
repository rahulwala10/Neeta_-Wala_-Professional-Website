/* Cosmic field — drifting star particles, faint constellation links,
   and slow rotating dotted mandala rings. Used behind dark sections. */
(function () {
  "use strict";
  var canvas = document.getElementById("cosmic");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, stars = [], t0 = performance.now();

  function gold(a) { return "rgba(232, 217, 180," + a + ")"; }
  function saffron(a) { return "rgba(221, 122, 28," + a + ")"; }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.round(Math.min(W * H / 9000, 130));
    stars = [];
    for (var i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        tw: Math.random() * Math.PI * 2,
        tws: 0.6 + Math.random() * 1.2,
        big: Math.random() < 0.12
      });
    }
  }

  function mandala(cx, cy, time) {
    var rings = [
      { r: Math.min(W, H) * 0.30, n: 24, dir: 1, sp: 0.05 },
      { r: Math.min(W, H) * 0.42, n: 36, dir: -1, sp: 0.035 },
      { r: Math.min(W, H) * 0.55, n: 48, dir: 1, sp: 0.022 }
    ];
    for (var k = 0; k < rings.length; k++) {
      var ring = rings[k];
      var rot = time * ring.sp * ring.dir;
      for (var i = 0; i < ring.n; i++) {
        var a = (i / ring.n) * Math.PI * 2 + rot;
        var x = cx + Math.cos(a) * ring.r;
        var y = cy + Math.sin(a) * ring.r * 0.82;
        ctx.beginPath();
        ctx.arc(x, y, k === 1 ? 1.4 : 1.0, 0, 6.2832);
        ctx.fillStyle = gold(0.16 - k * 0.03);
        ctx.fill();
      }
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    var motionOff = document.documentElement.getAttribute("data-motion") === "off";
    var time = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);

    // mandala behind
    mandala(W * 0.74, H * 0.42, motionOff || reduce ? 0 : time);

    // constellation links
    for (var i = 0; i < stars.length; i++) {
      for (var j = i + 1; j < stars.length; j++) {
        var dx = stars[i].x - stars[j].x;
        var dy = stars[i].y - stars[j].y;
        var d2 = dx * dx + dy * dy;
        if (d2 < 8000) {
          ctx.beginPath();
          ctx.moveTo(stars[i].x, stars[i].y);
          ctx.lineTo(stars[j].x, stars[j].y);
          ctx.strokeStyle = gold(0.08 * (1 - d2 / 8000));
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    // stars
    for (var s = 0; s < stars.length; s++) {
      var st = stars[s];
      if (!motionOff && !reduce) {
        st.x += st.vx; st.y += st.vy;
        if (st.x < 0) st.x = W; if (st.x > W) st.x = 0;
        if (st.y < 0) st.y = H; if (st.y > H) st.y = 0;
        st.tw += 0.02 * st.tws;
      }
      var tw = 0.5 + 0.5 * Math.sin(st.tw);
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, 6.2832);
      ctx.fillStyle = st.big ? saffron(0.35 + tw * 0.45) : gold(0.25 + tw * 0.5);
      ctx.fill();
    }
  }

  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt); rt = setTimeout(resize, 200);
  });
  resize();
  requestAnimationFrame(frame);
})();
