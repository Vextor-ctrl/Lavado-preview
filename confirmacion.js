/* Página de confirmación: muestra la última reserva (guardada solo en esta pestaña) */
var lang = "es";
function $(id) { return document.getElementById(id); }
function fmt(n) { return "₡" + Number(n).toLocaleString(T[lang].locale); }
function find(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
function nm(o) { return o[lang]; }
function icsEsc(t) { return String(t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }

var B = null;
try { B = JSON.parse(sessionStorage.getItem("bdp_ultima") || "null"); } catch (e) { B = null; }
if (B && !(typeof B.msg === "string" && /^\d{4}-\d{2}-\d{2}$/.test(B.date) && /^\d{2}:00$/.test(B.time) && find(SERVICES, B.s))) B = null;

function whenText() {
  var d = new Date(B.date + "T" + B.time + ":00"), h = Number(B.time.slice(0, 2));
  var hh = h % 12 === 0 ? 12 : h % 12;
  return d.toLocaleDateString(T[lang].locale, { weekday: "long", day: "numeric", month: "long" }) + ", " + hh + ":00 " + (h < 12 ? T[lang].am : T[lang].pm);
}
function render() {
  var box = $("resumen-conf"); box.textContent = "";
  if (!B) return;
  var dl = document.createElement("dl");
  function row(k, v) { var a = document.createElement("dt"), b = document.createElement("dd"); a.textContent = T[lang][k]; b.textContent = v; dl.appendChild(a); dl.appendChild(b); }
  var s = find(SERVICES, B.s), v = find(VEHICLES, B.v) || VEHICLES[0];
  var ex = (B.x || []).map(function (i) { return find(EXTRAS, i); }).filter(Boolean);
  row("service", nm(s)); row("vehicle", nm(v));
  row("extras", ex.length ? ex.map(nm).join(", ") : T[lang].none);
  row("place", T[lang].house + " " + String(B.house || ""));
  row("when", whenText());
  if (B.disc) row("discount", "−" + fmt(B.disc));
  row("total", fmt(B.total)); row("deposit", fmt(B.dep)); row("balance", fmt(B.bal));
  box.appendChild(dl);
}
function applyLang(l) {
  lang = l;
  document.documentElement.lang = l === "es" ? "es-CR" : "en";
  document.title = l === "es" ? "Reserva enviada | Brillo del Puente" : "Booking sent | Brillo del Puente";
  document.querySelectorAll("[data-es]").forEach(function (e) { e.textContent = e.dataset[l]; });
  document.querySelectorAll("[data-es-label]").forEach(function (e) { e.setAttribute("aria-label", e.dataset[l === "es" ? "esLabel" : "enLabel"]); });
  document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
  try { localStorage.setItem("burbujas_lang", l); } catch (e) { }
  render(); if (typeof gcalLinks === "function") gcalLinks();
}
document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); }); });
var saved = null; try { saved = localStorage.getItem("burbujas_lang"); } catch (e) { }
applyLang(saved === "en" ? "en" : "es");


/* Google Calendar: enlaces que abren el evento ya llenado */
function gcalLinks() {
  if (!B) return;
  var base = "https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=America%2FCosta_Rica";
  var d = B.date.replace(/-/g, ""), h = Number(B.time.slice(0, 2)), pad = function (n) { return String(n).padStart(2, "0"); };
  $("gcal").href = base + "&text=" + encodeURIComponent(T[lang].ics) +
    "&dates=" + d + "T" + pad(h) + "0000/" + d + "T" + pad(h + 1) + "0000" +
    "&details=" + encodeURIComponent(T[lang].icsDesc + "\n" + nm(find(SERVICES, B.s)) + " - " + fmt(B.total));
  var p = B.date.split("-"), n1 = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) + 21), n2 = new Date(n1.getFullYear(), n1.getMonth(), n1.getDate() + 1);
  var ymd = function (x) { return x.getFullYear() + pad(x.getMonth() + 1) + pad(x.getDate()); };
  $("gcal2").href = base + "&text=" + encodeURIComponent(T[lang].icsNext) + "&dates=" + ymd(n1) + "/" + ymd(n2) +
    "&details=" + encodeURIComponent(T[lang].icsNextDesc);
}
$("confirmacion").hidden = !B; $("sin-reserva").hidden = !!B;
if (B) {
  $("reabrir").href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(B.msg);
  gcalLinks();
  $("confirmacion").focus({ preventScroll: true });
}

function download(name, text) {
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
}
var stamp = function () { return new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"; };
$("btn-ics").addEventListener("click", function () {
  if (!B) return;
  var d = B.date.replace(/-/g, ""), h = Number(B.time.slice(0, 2));
  var start = d + "T" + String(h).padStart(2, "0") + "0000", end = d + "T" + String(h + 1).padStart(2, "0") + "0000";
  download("burbujas-cita.ics", ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Brillo del Puente//ES", "BEGIN:VEVENT",
    "UID:" + Date.now() + "@burbujas", "DTSTAMP:" + stamp(), "DTSTART:" + start, "DTEND:" + end, "SUMMARY:" + icsEsc(T[lang].ics),
    "DESCRIPTION:" + icsEsc(T[lang].icsDesc + "\n" + nm(find(SERVICES, B.s)) + " - " + fmt(B.total)),
    "END:VEVENT", "END:VCALENDAR"].join("\r\n"));
});
$("btn-ics2").addEventListener("click", function () {
  if (!B) return;
  var p = B.date.split("-"), d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) + 21);
  var ymd = function (x) { return x.getFullYear() + String(x.getMonth() + 1).padStart(2, "0") + String(x.getDate()).padStart(2, "0"); };
  var e2 = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  download("brillo-recordatorio.ics", ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Brillo del Puente//ES", "BEGIN:VEVENT",
    "UID:" + Date.now() + "r@burbujas", "DTSTAMP:" + stamp(), "DTSTART;VALUE=DATE:" + ymd(d), "DTEND;VALUE=DATE:" + ymd(e2),
    "SUMMARY:" + icsEsc(T[lang].icsNext), "DESCRIPTION:" + icsEsc(T[lang].icsNextDesc), "END:VEVENT", "END:VCALENDAR"].join("\r\n"));
});

// Modo claro / oscuro
(function () {
  var b = $("theme-toggle"); if (!b) return;
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    b.setAttribute("aria-pressed", String(t === "dark"));
    try { localStorage.setItem("bdp_theme", t); } catch (e) { }
  }
  b.setAttribute("aria-pressed", String(document.documentElement.getAttribute("data-theme") === "dark"));
  b.addEventListener("click", function () { setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"); });
})();
