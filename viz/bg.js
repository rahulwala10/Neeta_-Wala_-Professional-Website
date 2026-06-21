/* Site-wide ambient background — slow soft colour blobs + drifting dust.
   Very low opacity so it never harms readability. Sits behind all content. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var c = document.createElement("canvas");
  c.id = "site-bg";
  c.setAttribute("aria-hidden", "true");
  document.body.appendChild(c);
  var ctx = c.getContext("2d");
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, t0 = performance.now();

  var blobs = [
    { hue: "221,122,28", x: 0.18, y: 0.20, r: 0.42, a: 0.06, sx: 0.6, sy: 0.4 },
    { hue: "30,107,78",  x: 0.82, y: 0.30, r: 0.40, a: 0.05, sx: -0.5, sy: 0.6 },
    { hue: "188,154,82", x: 0.50, y: 0.78, r: 0.46, a: 0.05, sx: 0.4, sy: -0.5 },
    { hue: "110,29,42",  x: 0.30, y: 0.92, r: 0.38, a: 0.04, sx: -0.6, sy: -0.4 }
  ];
  var dust = [];

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(W * H / 26000, 46));
    dust = [];
    for (var i = 0; i < n; i++) {
      dust.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.5 + 0.4,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        ph: Math.random() * Math.PI * 2
      });
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    var off = document.documentElement.getAttribute("data-motion") === "off";
    var time = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);

    var minWH = Math.min(W, H);
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      var drift = (off || reduce) ? 0 : 1;
      var cx = (b.x + Math.sin(time * 0.06 * b.sx) * 0.05 * drift) * W;
      var cy = (b.y + Math.cos(time * 0.06 * b.sy) * 0.05 * drift) * H;
      var rad = b.r * minWH;
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, "rgba(" + b.hue + "," + b.a + ")");
      g.addColorStop(1, "rgba(" + b.hue + ",0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    for (var d = 0; d < dust.length; d++) {
      var p = dust[d];
      if (!off && !reduce) {
        p.x += p.vx; p.y += p.vy; p.ph += 0.02;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      }
      var tw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(p.ph));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.2832);
      ctx.fillStyle = "rgba(188,154,82," + (0.18 * tw) + ")";
      ctx.fill();
    }
  }

  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 200); });
  resize();
  requestAnimationFrame(frame);
})();
