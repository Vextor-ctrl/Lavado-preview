var $ = function (id) { return document.getElementById(id); };
var lang = "es", promoPct = 0;

function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function fmt(n) { return "₡" + Number(n).toLocaleString(T[lang].locale); }
var REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function rollTo(el, target) {
  if (el._raf) cancelAnimationFrame(el._raf);
  var from = typeof el._v === "number" ? el._v : target;
  el._v = target;
  if (REDUCED || from === target) { el.textContent = fmt(target); return; }
  var t0 = null, dur = 450;
  function step(ts) {
    if (t0 === null) t0 = ts;
    var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(Math.round(from + (target - from) * e));
    if (p < 1) el._raf = requestAnimationFrame(step); else el._raf = 0;
  }
  el._raf = requestAnimationFrame(step);
}
function nm(o) { return o[lang]; }

/* ---------- construir opciones ---------- */
function option(type, name, o, withDesc, surcharge) {
  var label = el("label", "opt");
  var input = document.createElement("input");
  input.type = type; input.name = name; input.value = o.id;
  var body = el("span", "opt-body");
  var n = el("span", "opt-name", o.es); n.dataset.es = o.es; n.dataset.en = o.en;
  body.appendChild(n);
  if (withDesc && o.des) { var d = el("span", "opt-desc", o.des); d.dataset.es = o.des; d.dataset.en = o.den; body.appendChild(d); }
  var p = el("span", "opt-price money"); p.dataset.amount = o.price; if (surcharge) p.dataset.prefix = "+";
  body.appendChild(p);
  label.appendChild(input); label.appendChild(body);
  input.addEventListener("change", function () { onChange(); });
  return label;
}
function build() {
  SERVICES.forEach(function (o) { $("servicios").appendChild(option("radio", "servicio", o, true, false)); });
  VEHICLES.forEach(function (o, i) { var l = option("radio", "vehiculo", o, false, true); if (i === 0) l.querySelector("input").checked = true; $("vehiculos").appendChild(l); });
  EXTRAS.forEach(function (o) { $("extras").appendChild(option("checkbox", "extra", o, true, true)); });
}

/* ---------- idioma ---------- */
function takenList() {
  var l = (typeof RESERVADOS !== "undefined" ? RESERVADOS.slice() : []);
  try { l = l.concat(JSON.parse(localStorage.getItem("bdp_taken") || "[]")); } catch (e) { }
  return l;
}
function isTaken(date, time) { return takenList().indexOf(date + " " + time) !== -1; }
function buildTimes() {
  var sel = $("hora"), prev = sel.value; sel.textContent = "";
  var ph = el("option", null, T[lang].pick); ph.value = ""; sel.appendChild(ph);
  SLOTS.forEach(function (h) {
    var hh = h % 12 === 0 ? 12 : h % 12;
    var o = el("option", null, hh + ":00 " + (h < 12 ? T[lang].am : T[lang].pm));
    o.value = (h < 10 ? "0" : "") + h + ":00";
    if (isTaken($("fecha").value, o.value)) { o.disabled = true; o.textContent += " (" + T[lang].busy + ")"; }
    sel.appendChild(o);
  });
  sel.value = prev;
}
function applyLang(l) {
  lang = l;
  document.documentElement.lang = l === "es" ? "es-CR" : "en";
  document.title = T[l].title;
  document.querySelectorAll("[data-es]").forEach(function (e) { e.textContent = e.dataset[l]; });
  document.querySelectorAll("[data-es-label]").forEach(function (e) { e.setAttribute("aria-label", e.dataset[l === "es" ? "esLabel" : "enLabel"]); });
  document.querySelectorAll("[data-es-alt]").forEach(function (e) { e.alt = e.dataset[l === "es" ? "esAlt" : "enAlt"]; });
  document.querySelectorAll(".money").forEach(function (e) {
    var a = Number(e.dataset.amount);
    e.textContent = a === 0 ? T[l].included : (e.dataset.prefix || "") + fmt(a);
  });
  document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
  buildTimes();
  try { localStorage.setItem("burbujas_lang", l); } catch (e) { }
  clearErrors(); onChange(); refreshPromoMsg(); if (window.calcUpdate) window.calcUpdate();
}

/* ---------- selección y resumen ---------- */
function sel(name) { var i = document.querySelector('input[name="' + name + '"]:checked'); return i ? i.value : null; }
function find(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
function state() {
  var extras = [].slice.call(document.querySelectorAll('input[name="extra"]:checked')).map(function (i) { return find(EXTRAS, i.value); });
  var s = find(SERVICES, sel("servicio")), v = find(VEHICLES, sel("vehiculo"));
  var sub = (s ? s.price : 0) + (v ? v.price : 0) + extras.reduce(function (a, x) { return a + x.price; }, 0);
  var disc = Math.round(sub * promoPct), total = sub - disc;
  var dep = Math.min(DEPOSIT, total), bal = total - dep;
  return { dep: dep, bal: bal, s: s, v: v, extras: extras, sub: sub, disc: disc, total: total };
}
function whenText() {
  var f = $("fecha").value, h = $("hora");
  if (!f || !h.value) return "—";
  var d = new Date(f + "T" + h.value + ":00");
  return d.toLocaleDateString(T[lang].locale, { weekday: "long", day: "numeric", month: "long" }) + ", " + h.options[h.selectedIndex].text;
}
/* Barra de progreso de la reserva */
function updateProgress() {
  var checks = [!!sel("servicio"), !!$("fecha").value, !!$("hora").value,
    /^[0-9]{3}[A-Za-z]?$/.test($("direccion").value.trim()),
    /^\p{L}[\p{L}\s'’-]*\p{L}$/u.test($("nombre").value.trim()), /^[0-9]{8}$/.test($("telefono").value),
    $("acepto").checked, $("acepto-datos").checked];
  var n = checks.filter(Boolean).length;
  $("prog").value = n;
  $("prog-label").textContent = n === checks.length ? T[lang].progressDone : T[lang].progress.replace("{n}", n).replace("{t}", checks.length);
  $("prog").className = n === checks.length ? "done" : "";
}
function onChange() {
  updateProgress();
  var st = state(), box = $("resumen"); box.textContent = "";
  var dl = el("dl");
  function row(k, v) { dl.appendChild(el("dt", null, T[lang][k])); dl.appendChild(el("dd", null, v)); }
  if (!st.s) { box.appendChild(el("p", "hint", T[lang].empty)); }
  else {
    row("service", nm(st.s));
    row("vehicle", nm(st.v));
    row("extras", st.extras.length ? st.extras.map(nm).join(", ") : T[lang].none);
    row("place", $("direccion").value.trim() ? T[lang].house + " " + $("direccion").value.trim() : T[lang].home);
    row("when", whenText());
    if (st.disc) row("discount", "−" + fmt(st.disc));
    row("deposit", fmt(st.dep));
    row("balance", fmt(st.bal));
    box.appendChild(dl);
  }
  rollTo($("total"), st.total);
  $("dep-text").textContent = T[lang].depText.replace("{x}", fmt(st.dep));
  $("dep-policy").textContent = T[lang].policy.replace("{h}", CANCEL_HOURS);
  $("sinpe-num").textContent = SINPE_NUMBER;
}

/* ---------- promo ---------- */
var promoState = "";
function refreshPromoMsg() {
  var m = $("promo-msg");
  if (promoState === "ok") m.textContent = T[lang].promoOk + Math.round(promoPct * 100) + "%.";
  else if (promoState === "bad") m.textContent = T[lang].promoBad;
  else if (promoState === "empty") m.textContent = T[lang].promoEmpty;
  else m.textContent = "";
}
$("aplicar-promo").addEventListener("click", function () {
  var c = $("promo").value.trim().toUpperCase();
  if (!c) { promoPct = 0; promoState = "empty"; }
  else if (PROMOS[c]) { promoPct = PROMOS[c]; promoState = "ok"; }
  else { promoPct = 0; promoState = "bad"; }
  refreshPromoMsg(); onChange();
});

/* ---------- validación ---------- */
function clearErrors() {
  document.querySelectorAll(".error").forEach(function (e) { e.hidden = true; e.textContent = ""; });
  document.querySelectorAll("[aria-invalid]").forEach(function (e) { e.removeAttribute("aria-invalid"); });
}
function fail(inputId, errId, key) {
  var e = $(errId); e.textContent = T[lang][key]; e.hidden = false;
  if (inputId) $(inputId).setAttribute("aria-invalid", "true");
}
function todayStr() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

function validate() {
  clearErrors(); var first = null;
  function mark(f) { if (!first) first = f; }
  if (!sel("servicio")) { fail(null, "err-servicio", "errServicio"); mark($("servicios").querySelector("input")); }
  if (!$("fecha").value || $("fecha").value < todayStr()) { fail("fecha", "err-fecha", "errFecha"); mark($("fecha")); }
  if (!$("hora").value) { fail("hora", "err-hora", "errHora"); mark($("hora")); }
  else if (isTaken($("fecha").value, $("hora").value)) { fail("hora", "err-hora", "busyNote"); mark($("hora")); }
  if (!/^[0-9]{3}[A-Za-z]?$/.test($("direccion").value.trim())) { fail("direccion", "err-direccion", "errDireccion"); mark($("direccion")); }
  if (!/^\p{L}[\p{L}\s'’-]*\p{L}$/u.test($("nombre").value.trim())) { fail("nombre", "err-nombre", "errNombre"); mark($("nombre")); }
  if (!/^[0-9]{8}$/.test($("telefono").value)) { fail("telefono", "err-telefono", "errTelefono"); mark($("telefono")); }
  if (!$("acepto").checked) { fail("acepto", "err-acepto", "errAcepto"); mark($("acepto")); }
  if (!$("acepto-datos").checked) { fail("acepto-datos", "err-datos", "errDatos"); mark($("acepto-datos")); }
  if (first) first.focus();
  return !first;
}

/* ---------- enviar y calendario ---------- */
function message(st) {
  var L = T[lang], lines = [L.hello,
  L.service + ": " + nm(st.s), L.vehicle + ": " + nm(st.v),
  L.extras + ": " + (st.extras.length ? st.extras.map(nm).join(", ") : L.none),
  L.place + ": " + L.home, L.address + ": " + $("direccion").value.trim()];
  lines.push(L.when + ": " + whenText());
  if (st.disc) lines.push(L.discount + ": " + fmt(st.disc));
  lines.push(L.total + ": " + fmt(st.total), L.msgDep.replace("{x}", fmt(st.dep)), L.msgBal + ": " + fmt(st.bal), L.msgOk, L.msgData, L.name + ": " + $("nombre").value.trim(), L.phone + ": " + $("telefono").value.trim());
  if ($("recordar") && $("recordar").checked) lines.push(L.remindMsg);
  if ($("notas").value.trim()) lines.push(L.notes + ": " + $("notas").value.trim());
  return lines.join("\n");
}
/* Simulación de conexión con el panel de administración (mismo navegador, sin servidor) */
function sendToAdmin(st) {
  if (typeof ADMIN_SYNC === "undefined" || !ADMIN_SYNC) return;
  try {
    var log = JSON.parse(localStorage.getItem("bdp_admin_log") || "[]"); if (!Array.isArray(log)) log = [];
    log.push({
      id: String(Date.now()) + Math.floor(Math.random() * 1000), fecha: $("fecha").value, hora: $("hora").value,
      nombre: $("nombre").value.trim(), tel: $("telefono").value, casa: $("direccion").value.trim(), vehiculo: "",
      tipo: st.v.es, servicio: st.s.es, extras: st.extras.map(function (o) { return o.es; }),
      total: st.total, adelanto: st.dep, pago: "Pendiente", estado: "Reservado",
      notas: $("notas").value.replace(/[<>]/g, "").trim(), recordar: !!($("recordar") && $("recordar").checked)
    });
    localStorage.setItem("bdp_admin_log", JSON.stringify(log.slice(-2000)));
  } catch (e) { }
}
$("form-reserva").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validate()) return;
  var st = state(), msg = message(st);
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  try { var tk = JSON.parse(localStorage.getItem("bdp_taken") || "[]"); tk.push($("fecha").value + " " + $("hora").value); localStorage.setItem("bdp_taken", JSON.stringify(tk)); } catch (e) { }
  try {
    sessionStorage.setItem("bdp_ultima", JSON.stringify({ msg: msg, date: $("fecha").value, time: $("hora").value, s: st.s.id, v: st.v.id,
      x: st.extras.map(function (o) { return o.id; }), house: $("direccion").value.trim(), disc: st.disc, total: st.total, dep: st.dep, bal: st.bal }));
  } catch (e) { }
  sendToAdmin(st);
  resetForm();
  location.href = "confirmacion.html";
});
/* Después de reservar: deja el formulario limpio para una nueva reserva */
function resetForm() {
  $("form-reserva").reset();
  var sedan = document.querySelector('#vehiculos input'); if (sedan) sedan.checked = true;
  promoPct = 0; $("promo-msg").textContent = "";
  document.querySelectorAll("#form-reserva [aria-invalid]").forEach(function (e) { e.removeAttribute("aria-invalid"); });
  document.querySelectorAll("#form-reserva .error, #form-reserva .err").forEach(function (e) { e.textContent = ""; });
  buildTimes(); onChange();
}
/* ---------- copiar SINPE ---------- */
$("copiar-sinpe").addEventListener("click", function () {
  var ok = function () { $("copiado").textContent = T[lang].copied; };
  var no = function () { $("copiado").textContent = T[lang].noCopy; };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(SINPE_NUMBER).then(ok, no); else no();
});

/* ---------- eventos ---------- */
["input", "change"].forEach(function (ev) { $("form-reserva").addEventListener(ev, updateProgress); });
["fecha", "hora", "direccion"].forEach(function (id) { $(id).addEventListener("change", onChange); });
$("fecha").addEventListener("change", buildTimes);
document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); }); });

build();
$("fecha").min = todayStr();
var saved = null; try { saved = localStorage.getItem("burbujas_lang"); } catch (e) { }
applyLang(saved === "en" ? "en" : "es"); // español por defecto (Costa Rica)

// App instalable (PWA)
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () { }); });
}
var deferredInstall = null;
window.addEventListener("beforeinstallprompt", function (e) {
  e.preventDefault(); deferredInstall = e; $("install-box").hidden = false;
});
$("install-btn").addEventListener("click", function () {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  deferredInstall.userChoice.then(function () { deferredInstall = null; $("install-box").hidden = true; });
});
window.addEventListener("appinstalled", function () { $("install-box").hidden = true; });
// Botón fijo "Reservar" en el teléfono: se oculta cuando ya se ve el formulario
if ("IntersectionObserver" in window) {
  new IntersectionObserver(function (en) { $("sticky-cta").classList.toggle("off", en[0].isIntersecting); }).observe($("reservar"));
}

// Al tocar cualquier parte del campo de fecha, se abre el calendario
$("fecha").addEventListener("click", function () {
  if (typeof this.showPicker === "function") { try { this.showPicker(); } catch (e) { } }
});

// Cada campo solo acepta lo que le corresponde (también al pegar texto)
function limpiar(id, re) {
  $(id).addEventListener("input", function () {
    var v = this.value.replace(re, "");
    if (v !== this.value) this.value = v;
  });
}
limpiar("nombre", /[^\p{L}\s'’-]/gu);
limpiar("telefono", /\D/g);
limpiar("direccion", /[^A-Za-z0-9]/g);
limpiar("notas", /[<>]/g);

// Burbujas de fondo, como las de un buzo: suben sin parar con distintos tamaños y velocidades
(function () {
  var box = $("scuba");
  if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var n = window.innerWidth < 640 ? 7 : 12;
  for (var i = 0; i < n; i++) {
    var b = document.createElement("i"), s = 5 + Math.random() * 15;
    b.style.cssText = "left:" + (Math.random() * 100) + "%;width:" + s + "px;height:" + s + "px;" +
      "animation-duration:" + (16 + Math.random() * 12) + "s," + (4 + Math.random() * 3) + "s;" +
      "animation-delay:-" + (Math.random() * 16) + "s,-" + (Math.random() * 3) + "s;";
    box.appendChild(b);
  }
})();

// Modo claro / oscuro
(function () {
  var b = document.getElementById("theme-toggle"); if (!b) return;
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    b.setAttribute("aria-pressed", String(t === "dark"));
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "dark" ? "#0A1A2B" : "#0B2A4A");
    try { localStorage.setItem("bdp_theme", t); } catch (e) { }
  }
  b.setAttribute("aria-pressed", String(document.documentElement.getAttribute("data-theme") === "dark"));
  b.addEventListener("click", function () { setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"); });
})();


/* Formulario de reserva desplegable */
(function () {
  var btn = document.getElementById("acc-toggle"), panel = document.getElementById("reservar-panel");
  if (!btn || !panel) return;
  function setOpen(open) { panel.hidden = !open; btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  window.openReserva = function () { setOpen(true); };
  btn.addEventListener("click", function () { setOpen(panel.hidden); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href$="#reservar"]');
    if (a) setOpen(true);
  });
  if (location.hash === "#reservar") { setOpen(true); }
})();
