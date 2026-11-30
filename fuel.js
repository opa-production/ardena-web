// Fuel estimate page (fuel.html). Kenyan towns: GeoNames (geonames.org), CC BY 4.0,
// taken from the ardena app (src/data/cities.js). Rows: [name, lat, lng].
var TOWNS = [
  ["Nairobi", -1.2833, 36.8167], 
  ["Kakamega", 0.2842, 34.7523], 
  ["Mombasa", -4.0547, 39.6636], 
  ["Nakuru", -0.3072, 36.0722], 
  ["Ruiru", -1.1466, 36.9609], 
  ["Eldoret", 0.5204, 35.2699], 
  ["Kisumu", -0.1022, 34.7617], 
  ["Kikuyu", -1.2463, 36.6629], 
  ["Thika", -1.0333, 37.0693], 
  ["Naivasha", -0.7138, 36.4326], 
  ["Karuri", -1.1764, 36.7564], 
  ["Matuga", -4.168, 39.5707], 
  ["Mwala", -1.3525, 37.4548], 
  ["Ongata Rongai", -1.3953, 36.764], 
  ["Jomvu", -3.9862, 39.6082], 
  ["Garissa", -0.4527, 39.646], 
  ["Kitale", 1.0157, 35.0062], 
  ["Limuru", -1.1136, 36.642], 
  ["Juja", -1.1015, 37.0132], 
  ["Kitengela", -1.4761, 36.9614], 
  ["Kiambu", -1.1714, 36.8356], 
  ["Mlolongo", -1.3964, 36.9403], 
  ["Malindi", -3.218, 40.1169], 
  ["Mandera", 3.9373, 41.8569], 
  ["Khwisero", 0.1712, 34.5947], 
  ["Kisii", -0.6817, 34.7667], 
  ["Ngong", -1.3527, 36.6699], 
  ["Mtwapa", -3.9394, 39.7488], 
  ["Wajir", 1.7471, 40.0573], 
  ["Lodwar", 3.1199, 35.5964], 
  ["Athi River", -1.4563, 36.9783], 
  ["Meru", 0.0463, 37.6559], 
  ["Nyeri", -0.4201, 36.9476], 
  ["Isiolo", 0.3546, 37.5822], 
  ["Ukunda", -4.2929, 39.564], 
  ["Kiserian", -1.4275, 36.6865], 
  ["Kilifi", -3.6305, 39.8499], 
  ["Nanyuki", 0.0062, 37.074], 
  ["Busia", 0.4601, 34.1117], 
  ["Migori", -1.0634, 34.4731], 
  ["Bungoma", 0.5635, 34.5605], 
  ["Narok", -1.0808, 35.8711], 
  ["Embu", -0.5399, 37.4574], 
  ["Machakos", -1.5223, 37.2652], 
  ["Githunguri", -1.0575, 36.7762], 
  ["El Wak", 2.8092, 40.9288], 
  ["Gilgil", -0.504, 36.3184], 
  ["Upper Gilgil", -0.2121, 36.2725], 
  ["Mbale", 0.0821, 34.7214], 
  ["Kimilili", 0.7877, 34.7156], 
  ["Kapenguria", 1.2389, 35.1119], 
  ["Kericho", -0.3677, 35.2831], 
  ["Voi", -3.396, 38.5561], 
  ["Imara Daima Estate", -1.3232, 36.8802], 
  ["Wanguru", -0.6839, 37.357], 
  ["Habaswein", 1.0166, 39.4912], 
  ["Molo", -0.2485, 35.7319], 
  ["Moyale", 3.5266, 39.0561], 
  ["Ol Kalou", -0.2709, 36.3792], 
  ["Mumias", 0.3347, 34.488], 
  ["Homa Bay", -0.5273, 34.4571], 
  ["Kinoi", -1.6558, 37.3745], 
  ["Kenol", -0.9373, 37.1228], 
  ["Masalani", -1.6941, 40.1701], 
  ["Murang’a", -0.721, 37.1526], 
  ["Webuye", 0.6004, 34.7712], 
  ["Njoro", -0.3302, 35.9445], 
  ["Iten", 0.6703, 35.5081], 
  ["Kapsabet", 0.2039, 35.105], 
  ["Lugulu", 0.3934, 34.304], 
  ["Tetu", -0.4342, 36.9168], 
  ["Nyahururu", 0.0381, 36.3634], 
  ["Marsabit", 2.3347, 37.9909], 
  ["Ramu", 3.9315, 41.2229], 
  ["Siaya", 0.0607, 34.2881], 
  ["Mariakani", -3.8626, 39.4746], 
  ["Maralal", 1.0967, 36.6981], 
  ["Mairo Inya", 0.0254, 36.4087], 
  ["Rongai", -0.1734, 35.8631], 
  ["Kerugoya", -0.4989, 37.2803], 
  ["Kitui", -1.367, 38.0106], 
  ["Makutano", 1.2588, 35.0957], 
  ["Elburgon", -0.3004, 35.8094], 
  ["Watamu", -3.3533, 40.0209], 
  ["Lamu", -2.2717, 40.902], 
  ["Kajiado", -1.8524, 36.7768], 
  ["Kabarnet", 0.4919, 35.743], 
  ["Nyamira", -0.5633, 34.9358], 
  ["Isebania", -1.2251, 34.4639], 
  ["Karatina", -0.4841, 37.1266], 
  ["Kakuma", 3.7136, 34.8572], 
  ["Lafey", 3.1511, 41.1858], 
  ["Bondo", -0.0962, 34.2732], 
  ["Chuka", -0.3332, 37.6459], 
  ["Kihancha", -1.1935, 34.6197], 
  ["Maua", 0.2332, 37.9409], 
  ["Taveta", -3.3988, 37.6834], 
  ["Takaba", 3.3553, 40.2228], 
  ["Eldama Ravine", 0.052, 35.7273], 
  ["Hola", -1.4826, 40.0334], 
  ["Maai Mahiu", -0.9886, 36.5854], 
  ["Mai", -0.9817, 36.5864], 
  ["Rongo", -0.7568, 34.5983], 
  ["Makueni Boma", -1.8039, 37.624], 
  ["Ogembo", -0.8012, 34.7258], 
  ["Oyugis", -0.5097, 34.7307], 
  ["Wote", -1.7808, 37.6288], 
  ["Emali", -2.0803, 37.472], 
  ["Garba Tula", 0.5339, 38.5188], 
  ["Mwingi", -0.9361, 38.0596], 
  ["Awendo", -0.9071, 34.529], 
  ["Kiminini", 0.8928, 34.9247], 
  ["Moi‘s Bridge", 0.8718, 35.1221], 
  ["Mazeras", -3.9643, 39.5498], 
  ["Malaba", 0.6351, 34.2816], 
  ["Muhoroni", -0.1582, 35.1964], 
  ["Makindu", -2.2781, 37.8187], 
  ["Thomas Magena home", -0.7702, 34.7508], 
  ["Diani", -4.2833, 39.5833]
];

// Popular trip spots that aren't towns in the list above.
TOWNS.push(
  ["Maasai Mara", -1.4425, 35.2167],
  ["Amboseli", -2.6527, 37.2606],
  ["Samburu Reserve", 0.5700, 37.5300],
  ["Tsavo West", -2.9900, 38.0600]
);

(function () {
  "use strict";

  var form = document.getElementById("fuelForm");
  if (!form) return;

  // ─── The maths: the same as the ardena app (src/utils/fuelEstimate.js) ────

  // Built-in pump prices (KSh per litre, per kWh for electric), used until the
  // backend answers and for any fuel type it has no price for.
  var DEFAULT_PRICES = { Petrol: 226, Diesel: 227, Hybrid: 226, Electric: 28 };

  // Real-world km per litre for a typical petrol car in each engine band.
  var PETROL_KM_PER_L = [
    [1000, 18], [1300, 16], [1500, 14.5], [1800, 13], [2000, 11.5],
    [2500, 10], [3000, 8.5], [4000, 7], [Infinity, 6]
  ];
  var FUEL_FACTOR = { Petrol: 1, Diesel: 1.2, Hybrid: 1.5 };
  var STYLE_FACTOR = { gentle: 0.92, mixed: 1, hard: 1.15 };
  var ROAD_FACTOR = 1.25; // road km vs a straight line on Kenyan intercity routes
  var ENGINE_SIZES = [1000, 1300, 1500, 1800, 2000, 2500, 3000, 3500, 4000, 4500];

  // Website only: a typical tank (or battery) for the gauge. Not part of the
  // cost, which comes from km/L and the pump price alone.
  var TANK_L = [[1000, 35], [1300, 40], [1500, 45], [1800, 50], [2000, 55], [2500, 65], [3000, 75], [4000, 85], [Infinity, 95]];
  var BATTERY_KWH = 60;

  function band(table, cc) {
    for (var i = 0; i < table.length; i++) if (cc <= table[i][0]) return table[i][1];
    return table[table.length - 1][1];
  }
  function efficiencyFor(cc, fuel) {
    if (fuel === "Electric") return cc > 2000 ? 5 : 6.5; // km per kWh
    return band(PETROL_KM_PER_L, cc) * (FUEL_FACTOR[fuel] || 1);
  }
  function roundTo(n, step) { return Math.round(n / step) * step; }
  function estimate(km, cc, fuel, price, style) {
    var efficiency = efficiencyFor(cc, fuel);
    var units = (km / efficiency) * (STYLE_FACTOR[style] || 1);
    var cost = units * price;
    // ±12%: traffic, hills, AC and passengers all move the real figure.
    return { low: roundTo(cost * 0.88, 50), high: roundTo(cost * 1.12, 50), mid: cost, units: units, efficiency: efficiency };
  }
  function engineLabel(cc) {
    return cc >= 4500 ? "Above 4.0L" : (Math.round(cc / 100) / 10).toFixed(1) + "L";
  }

  // ─── Places and distance ──────────────────────────────────────────────────

  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "")
      .toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  var places = TOWNS.map(function (t) { return { name: t[0], lat: t[1], lng: t[2], key: norm(t[0]) }; });
  function findPlace(name) {
    var k = norm(name);
    for (var i = 0; i < places.length; i++) if (places[i].key === k) return places[i];
    return null;
  }
  function searchPlaces(q, limit) {
    q = norm(q);
    if (!q) return [];
    var starts = [], words = [];
    places.forEach(function (p) {
      if (p.key.indexOf(q) === 0) starts.push(p);
      else if (p.key.split(" ").some(function (w) { return w.indexOf(q) === 0; })) words.push(p);
    });
    return starts.concat(words).slice(0, limit || 6);
  }
  function straightKm(a, b) {
    var R = 6371, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var h = Math.pow(Math.sin(dLat / 2), 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.pow(Math.sin(dLng / 2), 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  var API = (typeof getApiBase === "function" ? getApiBase() : "https://api.ardena.xyz") + "/api/v1";

  // Road distance from the backend (Mapbox, cached there for 30 days). Points
  // are rounded to 2 decimals and A to B shares a key with B to A, like the app.
  var routeCache = {};
  function pointKey(p) { return p.lat.toFixed(2) + "," + p.lng.toFixed(2); }
  function routeKey(a, b) { var x = pointKey(a), y = pointKey(b); return x < y ? x + "|" + y : y + "|" + x; }
  function getRoadKm(a, b) {
    var key = routeKey(a, b);
    if (routeCache[key]) return routeCache[key];
    var p = fetch(API + "/route-distance?from=" + encodeURIComponent(pointKey(a)) + "&to=" + encodeURIComponent(pointKey(b)), { headers: { accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var km = Number(d && d.km);
        // A road is never shorter than the straight line; ignore anything that is.
        if (!d || d.source !== "routing" || !isFinite(km) || km <= 0 || km < straightKm(a, b) * 0.9) throw new Error("no route");
        return { km: km, minutes: d.minutes };
      })
      .catch(function () { delete routeCache[key]; return null; });
    routeCache[key] = p;
    return p;
  }

  // Today's EPRA pump prices for a town (falls back to national on the server).
  var priceCache = {};
  function getPrices(town) {
    var key = norm(town);
    if (priceCache[key]) return priceCache[key];
    var p = fetch(API + "/fuel-prices" + (key ? "?town=" + encodeURIComponent(town) : ""), { headers: { accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var got = {};
        Object.keys((d && d.prices) || {}).forEach(function (f) {
          var n = Number(d.prices[f]);
          if (isFinite(n) && n > 0) got[f] = n;
        });
        if (got.Petrol) got.Hybrid = got.Petrol;
        return { prices: got, town: d.source === "town" ? d.town : null, from: d.effective_from };
      })
      .catch(function () { delete priceCache[key]; return null; });
    priceCache[key] = p;
    return p;
  }

  // ─── Formatting and motion ─────────────────────────────────────────────────

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }
  function ksh(n) { return Math.round(n).toLocaleString("en-KE"); }
  function oneDp(n) { return (Math.round(n * 10) / 10).toLocaleString("en-KE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  function twoDp(n) { return Number(n).toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function shortDate(iso) {
    var d = new Date(iso + "T00:00:00");
    return isNaN(d) ? "" : d.toLocaleDateString("en-KE", { day: "numeric", month: "short" });
  }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  // Numbers on the pump count up from where they were, like a real pump.
  var tweens = {};
  function rollTo(el, to, fmt, ms) {
    var id = el.id;
    var prev = tweens[id];
    var from = prev ? prev.value : 0;
    if (prev) { cancelAnimationFrame(prev.raf); clearTimeout(prev.timer); }
    var state = tweens[id] = { value: from, raf: 0, timer: 0 };
    function land() { cancelAnimationFrame(state.raf); state.value = to; el.textContent = fmt(to); }
    if (reduceMotion || from === to) { land(); return; }
    var start = performance.now(), dur = ms || 900;
    (function step() {
      var t = Math.min(1, (performance.now() - start) / dur);
      state.value = from + (to - from) * easeOut(t);
      el.textContent = fmt(state.value);
      if (t < 1) state.raf = requestAnimationFrame(step);
    })();
    // Browsers pause animation frames in background tabs; always land on the answer.
    state.timer = setTimeout(land, dur + 100);
  }

  // Gauge: -90deg is E, +90deg is F.
  var needle = $("gaugeNeedle"), arc = $("gaugeArc"), gauge = $("fuelGauge");
  var ARC_LEN = arc.getTotalLength ? arc.getTotalLength() : 283;
  arc.style.strokeDasharray = ARC_LEN;
  var gaugeLive = false, gaugeWant = 1;
  function setGauge(left, force) {
    left = Math.max(0, Math.min(1, left));
    gaugeWant = left;
    if (!gaugeLive && !force) return;
    needle.style.transform = "rotate(" + (-90 + 180 * left) + "deg)";
    arc.style.strokeDashoffset = ARC_LEN * (1 - left);
    gauge.classList.toggle("is-low", left < 0.2);
  }

  // ─── State and inputs ─────────────────────────────────────────────────────

  var state = {
    from: findPlace("Nairobi"),
    to: findPlace("Nakuru"),
    road: null,        // { key, km, minutes } once the backend answers
    prices: null,      // live prices for the "from" town
    priceTouched: false
  };

  function picked(name) { var el = form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ""; }
  function num(id, min, max, fallback) {
    var v = parseFloat($(id).value);
    if (!isFinite(v)) return fallback;
    return Math.max(min, Math.min(max, v));
  }

  function render() {
    var fuel = picked("fuel");
    var electric = fuel === "Electric";
    var cc = ENGINE_SIZES[+$("fuelCc").value] || 1500;
    var style = picked("style");
    var trip = picked("trip");
    var extra = num("fuelExtra", 0, 500, 0);
    var people = Math.round(num("fuelPeople", 1, 8, 1));
    var price = num("fuelPrice", 1, 1000, DEFAULT_PRICES[fuel]);

    $("fuelCcOut").textContent = engineLabel(cc) + (cc < 4500 ? " · " + cc.toLocaleString("en-KE") + " cc" : "");
    $("fuelExtraOut").textContent = extra + " km";
    $("fuelPriceUnit").textContent = electric ? "KSh per kWh" : "KSh per litre";
    fillRange($("fuelCc"));
    fillRange($("fuelExtra"));

    var a = state.from, b = state.to;
    var ready = a && b && a !== b;
    $("fuelResult").classList.toggle("is-empty", !ready);
    if (!ready) {
      $("ansSub").textContent = !a || !b ? "Pick where you're going" : "Pick two different places";
      return;
    }

    var key = routeKey(a, b);
    var byRoad = state.road && state.road.key === key;
    var oneWay = byRoad ? state.road.km : straightKm(a, b) * ROAD_FACTOR;
    var km = oneWay * (trip === "return" ? 2 : 1) + extra;
    var r = estimate(km, cc, fuel, price, style);
    var unit = electric ? "kWh" : "litres";

    // The range counts up from where it was.
    rollTo($("ansLow"), r.low, ksh);
    rollTo($("ansHigh"), r.high, ksh);
    $("ansSub").textContent = a.name + " to " + b.name + (trip === "return" ? " and back" : "") + ", best guess KSh " + ksh(roundTo(r.mid, 50));

    $("rowKm").textContent = Math.round(km).toLocaleString("en-KE") + " km";
    $("rowKmNote").textContent = byRoad ? "by road" : "approximate";
    $("rowTime").hidden = !(byRoad && state.road.minutes);
    if (byRoad && state.road.minutes) {
      var mins = state.road.minutes, h = Math.floor(mins / 60), m = mins % 60;
      $("rowTimeVal").textContent = (h ? h + " h " : "") + (m ? m + " min" : "") + " each way";
    }
    $("rowUnitsKey").textContent = electric ? "Charge" : "Fuel";
    $("rowUnits").textContent = oneDp(r.units) + " " + unit + " at KSh " + twoDp(price);
    $("rowEff").textContent = oneDp(r.efficiency) + (electric ? " km per kWh" : " km per litre");
    $("rowPerRow").hidden = people < 2;
    $("rowPer").textContent = "KSh " + ksh(roundTo(r.low / people, 50)) + " to " + ksh(roundTo(r.high / people, 50)) + ", split " + people + " ways";

    // Gauge: what's left in a full tank (or battery) at the end of the trip.
    var tank = electric ? BATTERY_KWH : band(TANK_L, cc);
    var tanks = r.units / tank;
    setGauge(1 - tanks);
    if (tanks <= 1) {
      $("gaugeCaption").textContent = "Start full and you finish with about " + Math.round((1 - tanks) * 100) + "% left";
    } else {
      var stops = Math.ceil(tanks) - 1;
      $("gaugeCaption").textContent = "About " + oneDp(tanks) + (electric ? " full charges: plan " : " tanks: plan ") + stops + (electric ? (stops === 1 ? " charging stop" : " charging stops") : (stops === 1 ? " stop to refuel" : " stops to refuel"));
    }
    $("gaugeTank").textContent = "Typical " + (electric ? "battery " : "tank ") + tank + " " + (electric ? "kWh" : "L");

    // Ask the backend for the road distance once per pair.
    if (!byRoad) {
      getRoadKm(a, b).then(function (res) {
        if (res && state.from === a && state.to === b) { state.road = { key: key, km: res.km, minutes: res.minutes }; render(); }
      });
    }
  }

  // Sliders fill up to the thumb.
  function fillRange(el) {
    var pct = ((el.value - el.min) / (el.max - el.min)) * 100;
    el.style.setProperty("--fill", pct + "%");
  }

  function loadPrice() {
    var fuel = picked("fuel");
    var town = state.from ? state.from.name : "";
    var note = $("fuelPriceNote");
    if (!state.priceTouched) $("fuelPrice").value = DEFAULT_PRICES[fuel];
    note.textContent = "Typical price";
    getPrices(town).then(function (res) {
      if (picked("fuel") !== fuel || (state.from ? state.from.name : "") !== town) return;
      var live = res && res.prices[fuel];
      if (live && !state.priceTouched) $("fuelPrice").value = live;
      note.textContent = live
        ? "EPRA price" + (res.town ? ", " + res.town : "") + (res.from ? ", from " + shortDate(res.from) : "")
        : "Typical price";
      note.classList.toggle("is-live", !!live);
      render();
    });
    render();
  }

  form.addEventListener("input", function (e) {
    if (e.target.id === "fuelPrice") state.priceTouched = true;
    if (e.target.classList.contains("fuel-town-input")) return;
    if (e.target.name === "fuel") { state.priceTouched = false; loadPrice(); return; }
    render();
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); });

  // People stepper
  form.querySelectorAll("[data-step]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = $("fuelPeople");
      input.value = Math.max(1, Math.min(8, (parseInt(input.value, 10) || 1) + Number(btn.dataset.step)));
      render();
    });
  });

  // ─── Town pickers (combobox) ──────────────────────────────────────────────

  function townPicker(which) {
    var input = $(which === "from" ? "fuelFrom" : "fuelTo");
    var list = $(which === "from" ? "fuelFromList" : "fuelToList");
    var results = [], active = -1;

    function close() { list.hidden = true; input.setAttribute("aria-expanded", "false"); active = -1; }
    function show() {
      results = searchPlaces(input.value, 6);
      list.innerHTML = "";
      results.forEach(function (p, i) {
        var li = document.createElement("li");
        li.id = input.id + "-opt-" + i;
        li.setAttribute("role", "option");
        li.className = "fuel-town-option";
        li.textContent = p.name;
        li.addEventListener("mousedown", function (e) { e.preventDefault(); choose(p); });
        list.appendChild(li);
      });
      list.hidden = results.length === 0;
      input.setAttribute("aria-expanded", results.length ? "true" : "false");
      setActive(results.length ? 0 : -1);
    }
    function setActive(i) {
      active = i;
      Array.prototype.forEach.call(list.children, function (li, j) { li.classList.toggle("is-active", j === i); li.setAttribute("aria-selected", j === i ? "true" : "false"); });
      if (i >= 0) input.setAttribute("aria-activedescendant", input.id + "-opt-" + i);
      else input.removeAttribute("aria-activedescendant");
    }
    function choose(p) {
      input.value = p.name;
      close();
      setPlace(which, p);
    }

    input.addEventListener("input", show);
    input.addEventListener("focus", function () { input.select(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" && results.length) { e.preventDefault(); setActive((active + 1) % results.length); }
      else if (e.key === "ArrowUp" && results.length) { e.preventDefault(); setActive((active - 1 + results.length) % results.length); }
      else if (e.key === "Enter") { e.preventDefault(); if (!list.hidden && results[active]) choose(results[active]); }
      else if (e.key === "Escape") close();
    });
    input.addEventListener("blur", function () {
      close();
      var p = findPlace(input.value);
      if (p) setPlace(which, p);
      else input.value = state[which] ? state[which].name : "";
    });
    return { set: function (p) { input.value = p ? p.name : ""; } };
  }

  var pickers = { from: townPicker("from"), to: townPicker("to") };

  function setPlace(which, p) {
    if (state[which] === p) return;
    state[which] = p;
    pickers[which].set(p);
    if (which === "from") loadPrice(); else render();
  }

  $("fuelSwap").addEventListener("click", function () {
    var a = state.from, b = state.to;
    state.from = b; state.to = a;
    pickers.from.set(b); pickers.to.set(a);
    this.classList.remove("is-spun"); void this.offsetWidth; this.classList.add("is-spun");
    loadPrice();
  });

  // Popular routes fill in the form.
  document.querySelectorAll("[data-route]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var parts = btn.dataset.route.split("|");
      var a = findPlace(parts[0]), b = findPlace(parts[1]);
      if (!a || !b) return;
      state.from = a; state.to = b;
      pickers.from.set(a); pickers.to.set(b);
      var trip = form.querySelector('input[name="trip"][value="' + (parts[2] || "oneway") + '"]');
      if (trip) trip.checked = true;
      loadPrice();
      $("calculator").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  });

  // ─── Hero art: the pump counts up while the gauge fills, then starts again ─

  function heroArt() {
    var needleEl = $("artNeedle"), arcEl = $("artArc"), kshEl = $("artKsh"), litresEl = $("artLitres");
    if (!needleEl) return;
    var LITRES = 45, PRICE = DEFAULT_PRICES.Petrol;
    function draw(f) {
      needleEl.setAttribute("transform", "rotate(" + (-90 + 180 * f) + " 430 300)");
      arcEl.setAttribute("stroke-dashoffset", 100 - 100 * f);
      kshEl.textContent = ksh(f * LITRES * PRICE);
      litresEl.textContent = oneDp(f * LITRES);
    }
    if (reduceMotion) { draw(0.75); return; }
    // fill for 4.2s, hold full for 1.6s, drop back over 0.8s
    var FILL = 4200, HOLD = 1600, BACK = 800, CYCLE = FILL + HOLD + BACK, t0 = performance.now();
    var art = $("fuelArt"), raf = 0;
    function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    function frame() {
      var t = (performance.now() - t0) % CYCLE, f;
      if (t < FILL) f = ease(t / FILL);
      else if (t < FILL + HOLD) f = 1;
      else f = 1 - ease((t - FILL - HOLD) / BACK);
      draw(f);
      art.classList.toggle("is-filling", t < FILL);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    // Only run while the art is on screen.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        cancelAnimationFrame(raf);
        if (entries[0].isIntersecting) raf = requestAnimationFrame(frame);
      }).observe(art);
    }
  }

  // ─── Start ────────────────────────────────────────────────────────────────

  pickers.from.set(state.from);
  pickers.to.set(state.to);

  // The needle does an ignition sweep (E to F) when the gauge first shows,
  // then settles on the answer. The numbers don't wait for it.
  needle.style.transform = "rotate(-90deg)";
  arc.style.strokeDashoffset = ARC_LEN;
  function start() {
    if (reduceMotion) { gaugeLive = true; setGauge(gaugeWant); return; }
    var want = gaugeWant;
    gauge.classList.add("is-sweeping");
    setGauge(1, true);
    gaugeWant = want;
    setTimeout(function () {
      gauge.classList.remove("is-sweeping");
      gaugeLive = true;
      setGauge(gaugeWant);
    }, 800);
  }
  loadPrice();
  heroArt();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries, obs) {
      if (entries[0].isIntersecting) { obs.disconnect(); start(); }
    }, { threshold: 0.35 }).observe(gauge);
  } else {
    start();
  }
})();
