/* Carculator: what could my car earn on ardena?
   Works on its own with built-in typical rates. When the ardena API has enough
   live listings for the car, it replaces them with real ones
   (GET /api/v1/host-tools/earnings-estimate). */
(function () {
  "use strict";

  var THIS_YEAR = new Date().getFullYear();
  var FALLBACK_FEE = 0.15; // the service fee stated on ardena.co.ke/host

  // Typical daily rates (KSh) by kind of car, before year and city adjustments.
  var SEGMENTS = {
    economy: 3000, midsize: 4000, compactSuv: 5500, suv: 7500, largeSuv: 12000,
    pickup: 8000, minivan: 9000, van: 10000, executive: 14000, luxurySuv: 20000
  };

  var CATALOG = {
    "Toyota": { "Vitz": "economy", "Passo": "economy", "Axio": "midsize", "Fielder": "midsize", "Premio": "midsize", "Allion": "midsize", "Corolla": "midsize", "Camry": "midsize", "Prius": "midsize", "Rush": "compactSuv", "Rav4": "compactSuv", "Harrier": "suv", "Fortuner": "suv", "Land Cruiser Prado": "largeSuv", "Land Cruiser V8": "luxurySuv", "Hilux": "pickup", "Noah": "minivan", "Voxy": "minivan", "Alphard": "minivan", "Hiace": "van" },
    "Nissan": { "Note": "economy", "March": "economy", "Juke": "compactSuv", "X-Trail": "suv", "Serena": "minivan", "Navara": "pickup" },
    "Honda": { "Fit": "economy", "Civic": "midsize", "Vezel": "compactSuv", "CR-V": "suv" },
    "Mazda": { "Demio": "economy", "Axela": "midsize", "CX-3": "compactSuv", "CX-5": "suv" },
    "Subaru": { "Impreza": "midsize", "Outback": "suv", "Forester": "suv" },
    "Suzuki": { "Swift": "economy", "Escudo": "compactSuv" },
    "Mitsubishi": { "Outlander": "suv", "Pajero": "largeSuv" },
    "Volkswagen": { "Polo": "economy", "Tiguan": "suv" },
    "Ford": { "Ranger": "pickup", "Everest": "largeSuv" },
    "Isuzu": { "D-Max": "pickup" },
    "Mercedes-Benz": { "C-Class": "executive", "E-Class": "executive", "GLE": "luxurySuv" },
    "BMW": { "3 Series": "executive", "5 Series": "executive", "X5": "luxurySuv" },
    "Audi": { "A4": "executive", "Q5": "luxurySuv" },
    "Lexus": { "RX": "luxurySuv" },
    "Land Rover": { "Discovery": "luxurySuv", "Range Rover": "luxurySuv" }
  };

  var CITIES = { "Nairobi": 1.1, "Mombasa": 1.05, "Nakuru": 1.0, "Kisumu": 0.95, "Eldoret": 0.92, "Another town": 0.88 };

  var $ = function (id) { return document.getElementById(id); };
  var els = {
    make: $("cc-make"), model: $("cc-model"), year: $("cc-year"), city: $("cc-city"),
    rate: $("cc-rate"), days: $("cc-days"), daysValue: $("cc-days-value"),
    amount: $("cc-amount"), range: $("cc-range"), gross: $("cc-gross"), fee: $("cc-fee"),
    feeLabel: $("cc-fee-label"), keep: $("cc-keep"), year12: $("cc-year12"), basis: $("cc-basis"),
    bar: $("cc-bar"), booked: $("cc-booked")
  };
  if (!els.make) return;

  var state = { fee: FALLBACK_FEE, live: null, rateTouched: false, timer: null, seq: 0 };

  var money = function (n) { return "KSh " + Math.round(n).toLocaleString("en-KE"); };
  var round50 = function (n) { return Math.round(n / 50) * 50; };

  function yearFactor(y) {
    var age = THIS_YEAR - y;
    if (age <= 2) return 1.08;
    if (age <= 5) return 1;
    return Math.max(0.62, 1 - 0.035 * (age - 5));
  }

  function typical() {
    var seg = (CATALOG[els.make.value] || {})[els.model.value];
    if (!seg) return null;
    var base = SEGMENTS[seg] * yearFactor(Number(els.year.value)) * (CITIES[els.city.value] || 1);
    return { low: round50(base * 0.8), median: round50(base), high: round50(base * 1.25) };
  }

  function fill(select, items, placeholder) {
    select.innerHTML = "";
    var o = document.createElement("option");
    o.value = ""; o.textContent = placeholder; o.disabled = true; o.selected = true;
    select.appendChild(o);
    items.forEach(function (t) {
      var op = document.createElement("option");
      op.value = t; op.textContent = t;
      select.appendChild(op);
    });
  }

  function render() {
    var days = Number(els.days.value);
    els.daysValue.textContent = days + (days === 1 ? " day" : " days") + " a month";
    var t = typical();
    var fee = state.fee;
    els.feeLabel.textContent = "ardena service fee (" + Math.round(fee * 100) + "%)";
    if (!t) {
      els.amount.textContent = "KSh 0";
      els.range.textContent = "Choose your car to see an estimate";
      ["gross", "fee", "keep", "year12"].forEach(function (k) { els[k].textContent = "KSh 0"; });
      els.bar.style.width = "0%";
      els.basis.textContent = "";
      return;
    }
    var live = state.live;
    var low = live ? live.low : t.low;
    var med = live ? live.median : t.median;
    var high = live ? live.high : t.high;
    var rate = state.rateTouched && Number(els.rate.value) > 0 ? Number(els.rate.value) : med;
    if (!state.rateTouched) els.rate.value = med;
    var gross = rate * days;
    var keep = gross * (1 - fee);
    els.amount.textContent = money(keep);
    els.range.textContent = "Typically " + money(low * days * (1 - fee)) + " to " + money(high * days * (1 - fee)) + " a month";
    els.gross.textContent = money(gross);
    els.fee.textContent = "- " + money(gross * fee);
    els.keep.textContent = money(keep);
    els.year12.textContent = money(keep * 12);
    els.bar.style.width = Math.round((1 - fee) * 100) + "%";
    els.basis.textContent = live
      ? "Daily rates come from " + live.listings + " similar cars live on ardena right now."
      : "Daily rates are typical for this kind of car. They sharpen as more similar cars list on ardena.";
  }

  function fetchLive() {
    var seq = ++state.seq;
    var name = els.make.value && els.model.value ? els.make.value + " " + els.model.value : "";
    if (!name) return;
    var base = (typeof getApiBase === "function" ? getApiBase() : "https://api.ardena.xyz") + "/api/v1";
    var city = els.city.value && els.city.value !== "Another town" ? "&city=" + encodeURIComponent(els.city.value) : "";
    fetch(base + "/host-tools/earnings-estimate?car=" + encodeURIComponent(name) + city)
      .then(function (r) { if (!r.ok) throw new Error("no"); return r.json(); })
      .then(function (d) {
        if (seq !== state.seq) return;
        if (typeof d.commission_rate === "number" && d.commission_rate > 0 && d.commission_rate < 0.6) state.fee = d.commission_rate;
        state.live = d.daily_rate ? { low: d.daily_rate.low, median: d.daily_rate.median, high: d.daily_rate.high, listings: d.listings } : null;
        if (d.occupancy && !state.daysTouched) {
          els.days.value = Math.min(30, Math.max(1, Math.round(d.occupancy * 30)));
        }
        if (!state.rateTouched) els.rate.value = "";
        render();
      })
      .catch(function () { if (seq === state.seq) { state.live = null; render(); } });
  }

  function changed() {
    state.live = null;
    if (!state.rateTouched) els.rate.value = "";
    render();
    clearTimeout(state.timer);
    state.timer = setTimeout(fetchLive, 350);
  }

  // Set up the choices.
  fill(els.make, Object.keys(CATALOG), "Choose a make");
  fill(els.model, [], "Choose a make first");
  var years = [];
  for (var y = THIS_YEAR; y >= THIS_YEAR - 18; y--) years.push(String(y));
  fill(els.year, years, "Choose a year");
  fill(els.city, Object.keys(CITIES), "Choose a city");
  els.year.value = String(THIS_YEAR - 6);
  els.city.value = "Nairobi";
  els.days.value = 14;

  els.make.addEventListener("change", function () {
    fill(els.model, Object.keys(CATALOG[els.make.value] || {}), "Choose a model");
    els.model.disabled = false;
    state.rateTouched = false;
    changed();
  });
  [els.model, els.year, els.city].forEach(function (el) {
    el.addEventListener("change", function () { state.rateTouched = false; changed(); });
  });
  els.days.addEventListener("input", function () { state.daysTouched = true; render(); });
  els.rate.addEventListener("input", function () {
    state.rateTouched = els.rate.value !== "";
    render();
  });
  els.model.disabled = true;
  render();
})();
