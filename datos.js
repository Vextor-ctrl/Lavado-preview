/* Datos del negocio: número, precios, servicios y extras. Editá aquí. */
// Cambiá este número por el tuyo (código de país + número, sin + ni espacios). Ej: 50688888888
var WHATSAPP_NUMBER = "50600000000";
// Adelanto de reserva (se descuenta del total). Cambiá estos tres valores por los tuyos.
var DEPOSIT = 3000;            // monto del adelanto en colones
var SINPE_NUMBER = "0000-0000"; // tu número de SINPE Móvil
var ADMIN_SYNC = false;         // SIMULACIÓN: guarda cada reserva en el panel de administración (solo en este mismo navegador; sin servidor)
var CANCEL_HOURS = 3;          // horas de aviso para recibir el adelanto de vuelta

var SERVICES = [
  { id: "expres", es: "Lavado exprés", en: "Express wash", des: "Exterior y secado a mano.", den: "Exterior wash and hand dry.", price: 7000 },
  { id: "completo", es: "Lavado completo", en: "Full wash", des: "Exterior, aspirado interior y vidrios.", den: "Exterior, interior vacuum and windows.", price: 12000 },
  { id: "premium", es: "Detallado premium", en: "Premium detail", des: "Lavado completo, cera y limpieza profunda del interior.", den: "Full wash, wax and deep interior clean.", price: 28000 }
];
document.querySelectorAll("[data-service]").forEach(function (e) {
  var sv = SERVICES.filter(function (x) { return x.id === e.dataset.service; })[0];
  if (sv) { e.classList.add("money"); e.dataset.amount = sv.price; }
});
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
