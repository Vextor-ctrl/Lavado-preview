var lang = "es";
function applyLang(l) {
  lang = l;
  document.documentElement.lang = l === "es" ? "es-CR" : "en";
  document.title = l === "es" ? "Términos y privacidad | Brillo del Puente" : "Terms and privacy | Brillo del Puente";
  document.querySelectorAll("[data-es]").forEach(function (e) { e.textContent = e.dataset[l]; });
  document.querySelectorAll("[data-es-label]").forEach(function (e) { e.setAttribute("aria-label", e.dataset[l === "es" ? "esLabel" : "enLabel"]); });
  document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
  try { localStorage.setItem("burbujas_lang", l); } catch (e) { }
}
document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); }); });
var saved = null; try { saved = localStorage.getItem("burbujas_lang"); } catch (e) { }
applyLang(saved === "en" ? "en" : "es");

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
