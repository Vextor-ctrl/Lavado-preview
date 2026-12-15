(function () {
  "use strict";
  if (!window.matchMedia || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var rm = matchMedia("(prefers-reduced-motion: reduce)");
  if (rm.matches) return;
  var layer = document.createElement("div");
  layer.className = "spark-layer"; layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  var last = 0, alive = 0, MAX = 14;
  var colors = ["#FFD23F", "#FFFFFF", "#7DD3FC", "#FFE58A"];
  document.addEventListener("mousemove", function (e) {
    if (rm.matches) return;
    var t = e.timeStamp;
    if (t - last < 45 || alive >= MAX) return;
    last = t; alive++;
    var s = document.createElement("i"), size = 8 + Math.random() * 10;
    s.style.left = (e.clientX + (Math.random() * 14 - 7)) + "px";
    s.style.top = (e.clientY + (Math.random() * 14 - 7)) + "px";
    s.style.width = s.style.height = size + "px";
    s.style.background = colors[Math.floor(Math.random() * colors.length)];
    s.style.setProperty("--dx", (Math.random() * 30 - 15) + "px");
    s.style.setProperty("--dy", (10 + Math.random() * 24) + "px");
    layer.appendChild(s);
    s.addEventListener("animationend", function () { s.remove(); alive--; });
  }, { passive: true });
})();
