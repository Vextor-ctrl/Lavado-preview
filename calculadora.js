/* Calculadora de precio (se carga después de app.js) */
/* ---------- calculadora de precio ---------- */
(function () {
  var cs = document.getElementById("calc-serv"), cv = document.getElementById("calc-veh"), ce = document.getElementById("calc-ext");
  if (!cs || !cv || !ce) return;
  SERVICES.forEach(function (o, i) { var l = option("radio", "calc-servicio", o, false, false); if (i === 0) l.querySelector("input").checked = true; cs.appendChild(l); });
  VEHICLES.forEach(function (o, i) { var l = option("radio", "calc-vehiculo", o, false, true); if (i === 0) l.querySelector("input").checked = true; cv.appendChild(l); });
  EXTRAS.forEach(function (o) { ce.appendChild(option("checkbox", "calc-extra", o, false, true)); });
  function pick(name) { var i = document.querySelector('input[name="' + name + '"]:checked'); return i ? i.value : null; }
  window.calcUpdate = function () {
    var s = find(SERVICES, pick("calc-servicio")), v = find(VEHICLES, pick("calc-vehiculo"));
    var t = (s ? s.price : 0) + (v ? v.price : 0);
    [].slice.call(document.querySelectorAll('input[name="calc-extra"]:checked')).forEach(function (i) { t += find(EXTRAS, i.value).price; });
    rollTo(document.getElementById("calc-total"), t);
    document.getElementById("calc-dep").textContent = T[lang].depLbl.replace("{x}", fmt(Math.min(DEPOSIT, t)));
  };
  document.getElementById("calculadora").addEventListener("change", window.calcUpdate);
  document.getElementById("calc-go").addEventListener("click", function () {
    function set(name, val, on) { var i = document.querySelector('input[name="' + name + '"][value="' + val + '"]'); if (i && i.checked !== on) { i.checked = on; i.dispatchEvent(new Event("change", { bubbles: true })); } }
    set("servicio", pick("calc-servicio"), true); set("vehiculo", pick("calc-vehiculo"), true);
    EXTRAS.forEach(function (o) { var on = !!document.querySelector('input[name="calc-extra"][value="' + o.id + '"]:checked'); set("extra", o.id, on); });
    if (window.openReserva) window.openReserva();
    var r = document.getElementById("reservar"); r.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    var f = document.getElementById("fecha"); if (f) f.focus({ preventScroll: true });
  });
})();
applyLang(lang); // reaplica el idioma a las opciones recién creadas
