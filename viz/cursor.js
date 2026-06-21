/* Custom cursor — eased ring follower + dot, grows over interactive elements */
(function () {
  "use strict";
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  var ring = document.createElement("div"); ring.className = "cursor-ring";
  var dot = document.createElement("div"); dot.className = "cursor-dot";
  document.body.appendChild(ring); document.body.appendChild(dot);

  var rx = window.innerWidth / 2, ry = window.innerHeight / 2;
  var mx = rx, my = ry;
  document.addEventListener("mousemove", function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = "translate(" + mx + "px," + my + "px)";
    document.body.classList.add("cursor-ready");
  });
  document.addEventListener("mousedown", function () { document.body.classList.add("cursor-down"); });
  document.addEventListener("mouseup", function () { document.body.classList.remove("cursor-down"); });
  document.addEventListener("mouseleave", function () { document.body.classList.remove("cursor-ready"); });

  function loop() {
    requestAnimationFrame(loop);
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = "translate(" + rx + "px," + ry + "px)";
  }
  loop();

  var sel = "a,button,.lang-card,.program-card,.why-card,.channel,input,select,textarea,.testi-arrow,.form-tab,.btn,.gauge,.lang-card-head,.program-head";
  document.addEventListener("mouseover", function (e) { if (e.target.closest(sel)) document.body.classList.add("cursor-hover"); });
  document.addEventListener("mouseout", function (e) { if (e.target.closest(sel)) document.body.classList.remove("cursor-hover"); });
})();
