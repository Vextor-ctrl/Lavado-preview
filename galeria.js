(function () {
  "use strict";
  var list = (typeof TRABAJOS !== "undefined" && TRABAJOS) || [];
  if (!list.length) return;
  var sec = document.getElementById("trabajos");
  var ul = document.getElementById("trabajos-lista");
  if (!sec || !ul) return;
  list.forEach(function (t) {
    if (!t || typeof t.src !== "string" || t.src.indexOf("data:image/") !== 0) return;
    var es = String(t.es || "").slice(0, 120), en = String(t.en || t.es || "").slice(0, 120);
    var li = document.createElement("li");
    var img = document.createElement("img");
    img.src = t.src; img.loading = "lazy"; img.decoding = "async";
    img.setAttribute("data-es-alt", es || "Trabajo realizado");
    img.setAttribute("data-en-alt", en || "Completed work");
    img.alt = es || "Trabajo realizado";
    li.appendChild(img);
    if (es) {
      var p = document.createElement("p");
      p.className = "work-cap";
      p.setAttribute("data-es", es); p.setAttribute("data-en", en);
      p.textContent = es;
      li.appendChild(p);
    }
    ul.appendChild(li);
  });
  if (!ul.children.length) return;
  sec.hidden = false;
  var stock = document.getElementById("galeria-ejemplo");
  if (stock) stock.hidden = true;
})();
