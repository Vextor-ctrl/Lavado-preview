// Cambiá este número por el tuyo (código de país + número, sin + ni espacios). Ej: 50688888888
var WHATSAPP_NUMBER = "50600000000";
// Adelanto de reserva (se descuenta del total). Cambiá estos tres valores por los tuyos.
var DEPOSIT = 3000;            // monto del adelanto en colones
var SINPE_NUMBER = "0000-0000"; // tu número de SINPE Móvil
var CANCEL_HOURS = 3;          // horas de aviso para recibir el adelanto de vuelta

var SERVICES = [
  { id: "expres", es: "Lavado exprés", en: "Express wash", des: "Exterior y secado a mano.", den: "Exterior wash and hand dry.", price: 7000 },
  { id: "completo", es: "Lavado completo", en: "Full wash", des: "Exterior, aspirado interior y vidrios.", den: "Exterior, interior vacuum and windows.", price: 12000 },
  { id: "premium", es: "Detallado premium", en: "Premium detail", des: "Lavado completo, cera y limpieza profunda del interior.", den: "Full wash, wax and deep interior clean.", price: 28000 }
];
var VEHICLES = [
  { id: "sedan", es: "Sedán", en: "Sedan", price: 0 },
  { id: "suv", es: "SUV / Crossover", en: "SUV / Crossover", price: 2000 },
  { id: "pickup", es: "Pickup", en: "Pickup", price: 3000 }
];
var EXTRAS = [
  { id: "eco", es: "Champú ecológico", en: "Eco-friendly shampoo", des: "Biodegradable, cuida el agua.", den: "Biodegradable, gentle on water.", price: 1500 },
  { id: "cera", es: "Cera a mano", en: "Hand wax", des: "Brillo y protección.", den: "Shine and protection.", price: 5000 },
  { id: "ceramico", es: "Sellador cerámico", en: "Ceramic sealant", des: "Protección más duradera.", den: "Longer-lasting protection.", price: 8000 },
  { id: "llantas", es: "Brillo para llantas", en: "Tire shine", des: "Llantas como nuevas.", den: "Tires like new.", price: 2000 },
  { id: "aroma", es: "Aromatizante", en: "Air freshener", des: "Olor fresco por dentro.", den: "Fresh smell inside.", price: 1500 }
];
var PROMOS = { "BARRIO10": 0.10 };
var SLOTS = [8, 9, 10, 11, 12, 13, 14, 15, 16];

var T = {
  es: {
    title: "Brillo del Puente | Reservá tu lavado de carro", service: "Servicio", vehicle: "Vehículo", extras: "Extras", place: "Lugar", when: "Cuándo", none: "Ninguno", pick: "Elegí una hora", empty: "Todavía no elegís nada.",
    errServicio: "Elegí un servicio.", errFecha: "Elegí una fecha de hoy en adelante.", errHora: "Elegí una hora.", errNombre: "Escribí tu nombre (solo letras).", errTelefono: "Escribí tu teléfono: 8 números, sin espacios ni guiones.", errDireccion: "Escribí tu número de casa (números, letras o guion).", errAcepto: "Marcá la casilla para continuar.", errDatos: "Necesitamos tu autorización para usar tus datos y tomar la reserva.", msgData: "Autorizo el uso de mis datos para gestionar la reserva.", deposit: "Adelanto", balance: "Saldo al terminar", copied: "Número copiado.", noCopy: "No se pudo copiar. Seleccionalo y copialo a mano.",
    depText: "Para reservar tu hora, enviá un adelanto de {x} por SINPE Móvil. Se descuenta del total.",
    policy: "Si cancelás con al menos {h} horas de anticipación, te devolvemos el adelanto completo. Si cancelás después, el adelanto no se devuelve.",
    msgDep: "Adelanto por SINPE Móvil: {x} (te envío el comprobante en este chat)", msgBal: "Saldo al terminar", msgOk: "Acepto la política de cancelación. Autorizo el uso del agua y la electricidad de mi casa para el lavado, y que tomen fotos del vehículo antes del servicio.",
    promoOk: "¡Código aplicado! Descuento del ", promoBad: "Ese código no existe.", promoEmpty: "Escribí un código.", busy: "ocupada", busyNote: "Esa hora ya está ocupada. Elegí otra.", sent: "Abrimos WhatsApp con tu reserva. Enviá el mensaje y el comprobante del SINPE para confirmarla.", popup: "Si no se abrió WhatsApp, permitilo en tu navegador y volvé a intentar.",
    hello: "Hola, quiero reservar un lavado:", name: "Nombre", phone: "Teléfono", notes: "Notas", total: "Total", address: "Número de casa", included: "Incluido", discount: "Descuento",
    home: "En tu casa", house: "Casa", ics: "Lavado de carro - Brillo del Puente", icsDesc: "Reserva pendiente de confirmar por WhatsApp.", am: "a. m.", pm: "p. m.", locale: "es-CR"
  },
  en: {
    title: "Brillo del Puente | Book your car wash", service: "Service", vehicle: "Vehicle", extras: "Extras", place: "Where", when: "When", none: "None", pick: "Choose a time", empty: "You haven't picked anything yet.",
    errServicio: "Choose a service.", errFecha: "Choose a date from today onward.", errHora: "Choose a time.", errNombre: "Enter your name (letters only).", errTelefono: "Enter your phone: 8 digits, no spaces or dashes.", errDireccion: "Enter your house number (numbers, letters or a dash).", errAcepto: "Check the box to continue.", errDatos: "We need your authorization to use your data and take the booking.", msgData: "I authorize the use of my data to manage the booking.", deposit: "Deposit", balance: "Balance after the wash", copied: "Number copied.", noCopy: "Could not copy. Select it and copy it by hand.",
    depText: "To hold your slot, send a deposit of {x} by SINPE Móvil. It is deducted from the total.",
    policy: "If you cancel at least {h} hours ahead, we refund the full deposit. If you cancel later, the deposit is not refunded.",
    msgDep: "SINPE Móvil deposit: {x} (I will send the receipt in this chat)", msgBal: "Balance after the wash", msgOk: "I accept the cancellation policy. I authorize the use of my home’s water and electricity for the wash, and photos of the vehicle before the service.",
    promoOk: "Code applied! Discount of ", promoBad: "That code doesn't exist.", promoEmpty: "Enter a code.", busy: "taken", busyNote: "That time is already taken. Pick another.", sent: "We opened WhatsApp with your booking. Send the message and your SINPE receipt to confirm it.", popup: "If WhatsApp didn't open, allow pop-ups in your browser and try again.",
    hello: "Hi, I'd like to book a car wash:", name: "Name", phone: "Phone", notes: "Notes", total: "Total", address: "House number", included: "Included", discount: "Discount",
    home: "At your home", house: "House", ics: "Car wash - Brillo del Puente", icsDesc: "Booking pending confirmation on WhatsApp.", am: "AM", pm: "PM", locale: "en-US"
  }
};

var $ = function (id) { return document.getElementById(id); };
var lang = "es", promoPct = 0, lastBooking = null;

function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function fmt(n) { return "₡" + Number(n).toLocaleString(T[lang].locale); }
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
  try { l = l.concat(JSON.parse(localStorage.getItem("bdp_taken") || "[]")); } catch (e) {}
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
  try { localStorage.setItem("burbujas_lang", l); } catch (e) {}
  clearErrors(); onChange(); refreshPromoMsg();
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
function onChange() {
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
  $("total").textContent = fmt(st.total);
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
  if (!/^[A-Za-z0-9]+(-[A-Za-z0-9]+)?$/.test($("direccion").value.trim())) { fail("direccion", "err-direccion", "errDireccion"); mark($("direccion")); }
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
  if ($("notas").value.trim()) lines.push(L.notes + ": " + $("notas").value.trim());
  return lines.join("\n");
}
$("form-reserva").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validate()) return;
  var st = state(), msg = message(st);
  var w = window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  $("aviso").textContent = w ? T[lang].sent : T[lang].popup;
  try { var tk = JSON.parse(localStorage.getItem("bdp_taken") || "[]"); tk.push($("fecha").value + " " + $("hora").value); localStorage.setItem("bdp_taken", JSON.stringify(tk)); } catch (e) {}
  buildTimes();
  lastBooking = { date: $("fecha").value, time: $("hora").value, st: st };
  $("btn-ics").hidden = false;
  $("reabrir").href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  $("confirmacion").hidden = false;
  $("confirmacion").scrollIntoView({ behavior: "smooth", block: "center" });
  $("confirmacion").focus({ preventScroll: true });
  celebrate();
});
function celebrate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var box = document.createElement("div"); box.className = "pop"; box.setAttribute("aria-hidden", "true");
  for (var i = 0; i < 14; i++) {
    var b = document.createElement("i"), s = 14 + Math.random() * 30;
    b.style.cssText = "left:" + (Math.random() * 100) + "%;width:" + s + "px;height:" + s + "px;animation-delay:" + (Math.random() * .5) + "s";
    box.appendChild(b);
  }
  document.body.appendChild(box);
  setTimeout(function () { box.remove(); }, 2400);
}
function icsEsc(t) { return String(t).replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
$("btn-ics").addEventListener("click", function () {
  if (!lastBooking) return;
  var d = lastBooking.date.replace(/-/g, ""), h = Number(lastBooking.time.slice(0, 2));
  var start = d + "T" + String(h).padStart(2, "0") + "0000", end = d + "T" + String(h + 1).padStart(2, "0") + "0000";
  var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Brillo del Puente//ES", "BEGIN:VEVENT",
    "UID:" + Date.now() + "@burbujas", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    "DTSTART:" + start, "DTEND:" + end, "SUMMARY:" + icsEsc(T[lang].ics),
    "DESCRIPTION:" + icsEsc(T[lang].icsDesc + "\n" + nm(lastBooking.st.s) + " - " + fmt(lastBooking.st.total)),
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "burbujas-cita.ics";
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(a.href);
});

/* ---------- copiar SINPE ---------- */
$("copiar-sinpe").addEventListener("click", function () {
  var ok = function () { $("copiado").textContent = T[lang].copied; };
  var no = function () { $("copiado").textContent = T[lang].noCopy; };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(SINPE_NUMBER).then(ok, no); else no();
});

/* ---------- eventos ---------- */
["fecha", "hora", "direccion"].forEach(function (id) { $(id).addEventListener("change", onChange); });
$("fecha").addEventListener("change", buildTimes);
document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); }); });

build();
$("fecha").min = todayStr();
var saved = null; try { saved = localStorage.getItem("burbujas_lang"); } catch (e) {}
applyLang(saved === "en" ? "en" : "es"); // español por defecto (Costa Rica)

// App instalable (PWA)
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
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
  if (typeof this.showPicker === "function") { try { this.showPicker(); } catch (e) {} }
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
limpiar("direccion", /[^A-Za-z0-9-]/g);
limpiar("notas", /[<>]/g);

// Burbujas de fondo, como las de un buzo: suben sin parar con distintos tamaños y velocidades
(function () {
  var box = $("scuba");
  if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var n = window.innerWidth < 640 ? 16 : 30;
  for (var i = 0; i < n; i++) {
    var b = document.createElement("i"), s = 6 + Math.random() * 30;
    b.style.cssText = "left:" + (Math.random() * 100) + "%;width:" + s + "px;height:" + s + "px;" +
      "animation-duration:" + (7 + Math.random() * 9) + "s,"+ (2 + Math.random() * 2) + "s;" +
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
    try { localStorage.setItem("bdp_theme", t); } catch (e) {}
  }
  b.setAttribute("aria-pressed", String(document.documentElement.getAttribute("data-theme") === "dark"));
  b.addEventListener("click", function () { setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"); });
})();
