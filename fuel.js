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
  // Any other place in Kenya comes from Photon (free search over OpenStreetMap),
  // or from a pin dropped on the map.
  var KE_BBOX = "33.8,-4.8,41.95,5.1";
  function makePlace(name, lat, lng, sub) {
    return { name: name, sub: sub || "", lat: lat, lng: lng, key: norm(name), custom: true };
  }
  function nearestTown(p) {
    var best = null;
    places.forEach(function (t) {
      var d = straightKm(p, t);
      if (!best || d < best.km) best = { place: t, km: d };
    });
    return best;
  }
  // The town whose EPRA price we use: the place itself, or a known town within 40 km.
  function priceTown(p) {
    if (!p) return "";
    if (!p.custom) return p.name;
    var n = nearestTown(p);
    return n && n.km <= 40 ? n.place.name : "";
  }
  function photonLabel(props) {
    var name = props.name || props.street || props.district || props.city || props.county || "";
    var area = [props.district, props.city, props.county, props.state].filter(function (x, i, arr) {
      return x && x !== name && arr.indexOf(x) === i;
    });
    return { name: name, sub: area.slice(0, 2).join(", ") };
  }
  function remoteSearch(q, signal) {
    var url = "https://photon.komoot.io/api/?lang=en&limit=7&bbox=" + KE_BBOX + "&q=" + encodeURIComponent(q);
    return fetch(url, { headers: { accept: "application/json" }, signal: signal })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var out = [];
        ((d && d.features) || []).forEach(function (f) {
          var pr = f.properties || {}, c = f.geometry && f.geometry.coordinates;
          if (!c || (pr.countrycode && pr.countrycode !== "KE")) return;
          var l = photonLabel(pr);
          if (!l.name) return;
          var dup = out.some(function (o) { return o.name === l.name && o.sub === l.sub; });
          if (!dup) out.push(makePlace(l.name, c[1], c[0], l.sub));
        });
        return out;
      })
      .catch(function (e) { if (e && e.name === "AbortError") throw e; return null; });
  }
  function reverseName(lat, lng) {
    return fetch("https://photon.komoot.io/reverse?lang=en&limit=1&lat=" + lat + "&lon=" + lng, { headers: { accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var f = d && d.features && d.features[0];
        return f ? photonLabel(f.properties || {}) : null;
      })
      .catch(function () { return null; });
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
  var routeCache = {}, kmCache = {}, lineCache = {};
  function pointKey(p) { return p.lat.toFixed(2) + "," + p.lng.toFixed(2); }
  function routeKey(a, b) { var x = pointKey(a), y = pointKey(b); return x < y ? x + "|" + y : y + "|" + x; }
  function pairKey(a, b) { return [a.lat, a.lng, b.lat, b.lng].map(function (n) { return n.toFixed(4); }).join(","); }

  // Drawn route and driving time from OSRM (free, OpenStreetMap roads).
  function getLine(a, b) {
    var key = pairKey(a, b);
    if (lineCache[key]) return lineCache[key];
    var url = "https://router.project-osrm.org/route/v1/driving/" + a.lng + "," + a.lat + ";" + b.lng + "," + b.lat + "?overview=simplified&geometries=geojson";
    var p = fetch(url, { headers: { accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var r0 = d && d.routes && d.routes[0];
        var km = r0 ? r0.distance / 1000 : 0;
        if (!r0 || !isFinite(km) || km <= 0 || km < straightKm(a, b) * 0.9) throw new Error("no route");
        return { km: km, minutes: Math.round(r0.duration / 60), line: r0.geometry.coordinates.map(function (c) { return [c[1], c[0]]; }) };
      })
      .catch(function () { delete lineCache[key]; return null; });
    lineCache[key] = p;
    return p;
  }

  // Distance, time and line for a pair. Two known towns use ardena's own routing
  // distance (the same as the app); any other place uses OSRM.
  function getRoute(a, b) {
    var key = pairKey(a, b);
    if (routeCache[key]) return routeCache[key];
    var known = !a.custom && !b.custom;
    var p = Promise.all([getLine(a, b), known ? getRoadKm(a, b) : Promise.resolve(null)]).then(function (r) {
      var line = r[0], api = r[1];
      if (!line && !api) { delete routeCache[key]; return null; }
      return {
        km: api ? api.km : line.km,
        minutes: (api && api.minutes) || (line && line.minutes) || 0,
        line: line ? line.line : null
      };
    });
    routeCache[key] = p;
    return p;
  }

  function getRoadKm(a, b) {
    var key = routeKey(a, b);
    if (kmCache[key]) return kmCache[key];
    var p = fetch(API + "/route-distance?from=" + encodeURIComponent(pointKey(a)) + "&to=" + encodeURIComponent(pointKey(b)), { headers: { accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var km = Number(d && d.km);
        // A road is never shorter than the straight line; ignore anything that is.
        if (!d || d.source !== "routing" || !isFinite(km) || km <= 0 || km < straightKm(a, b) * 0.9) throw new Error("no route");
        return { km: km, minutes: d.minutes };
      })
      .catch(function () { delete kmCache[key]; return null; });
    kmCache[key] = p;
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

  function picked(name) {
    var hid = form.querySelector('input[type="hidden"][name="' + name + '"]');
    if (hid) return hid.value;
    var el = form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : "";
  }
  function num(id, min, max, fallback) {
    var v = parseFloat($(id).value);
    if (!isFinite(v)) return fallback;
    return Math.max(min, Math.min(max, v));
  }

  // One way / return toggle: play the 9 rendered frames from where the knob is to where it should be.
  var toggleEl = $("fuelToggle"), toggleAt = 0, toggleTo = 0, toggleRaf = 0;
  function showToggle(f) { toggleAt = f; if (toggleEl) toggleEl.style.setProperty("--frame", Math.round(f)); }
  function syncToggle() {
    if (!toggleEl) return;
    var to = picked("trip") === "return" ? 8 : 0;
    if (to === toggleTo) return;
    toggleTo = to;
    cancelAnimationFrame(toggleRaf);
    if (reduceMotion) { showToggle(to); return; }
    var from = toggleAt, start = performance.now(), dur = 300;
    (function step() {
      var t = Math.min(1, (performance.now() - start) / dur);
      var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      showToggle(from + (to - from) * e);
      if (t < 1) toggleRaf = requestAnimationFrame(step); else showToggle(to);
    })();
    setTimeout(function () { if (toggleTo === to) showToggle(to); }, dur + 100);
  }

  // Drag the knob: it follows the pointer between the two stops, then snaps to the nearer one.
  if (toggleEl && window.PointerEvent) {
    var drag = null, justDragged = false;
    toggleEl.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button > 0) return;
      drag = { x: e.clientX, id: e.pointerId, moved: false };
    });
    toggleEl.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.x) < 5) return;
        drag.moved = true;
        cancelAnimationFrame(toggleRaf);
        try { toggleEl.setPointerCapture(e.pointerId); } catch (err) {}
        toggleEl.classList.add("is-dragging");
      }
      var r = toggleEl.getBoundingClientRect();
      var c0 = r.left + r.width * 0.273, c1 = r.left + r.width * 0.727;
      drag.frac = Math.max(0, Math.min(1, (e.clientX - c0) / (c1 - c0)));
      showToggle(drag.frac * 8);
    });
    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      toggleEl.classList.remove("is-dragging");
      if (!d.moved) return;
      justDragged = true;
      setTimeout(function () { justDragged = false; }, 0);
      var want = d.frac >= 0.5 ? "return" : "oneway";
      var radio = toggleEl.querySelector('input[value="' + want + '"]');
      toggleTo = -1; // force the settle animation from wherever the knob was let go
      if (radio.checked) syncToggle();
      else { radio.checked = true; radio.dispatchEvent(new Event("input", { bubbles: true })); }
    }
    toggleEl.addEventListener("pointerup", endDrag);
    toggleEl.addEventListener("pointercancel", endDrag);
    toggleEl.addEventListener("click", function (e) { if (justDragged) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  function render() {
    syncToggle();
    var fuel = picked("fuel") || "Petrol";
    var electric = fuel === "Electric";
    var cc = ENGINE_SIZES[+$("fuelCc").value] || 1500;
    var style = picked("style");
    var trip = picked("trip");
    var extra = num("fuelExtra", 0, 500, 0);
    var people = Math.round(num("fuelPeople", 1, 8, 1));
    var price = num("fuelPrice", 1, 1000, DEFAULT_PRICES[fuel] || 226);

    $("fuelCcOut").textContent = engineLabel(cc) + (cc < 4500 ? " · " + cc.toLocaleString("en-KE") + " cc" : "");
    $("fuelExtraOut").textContent = extra + " km";
    $("fuelPriceUnit").textContent = electric ? "KSh per kWh" : "KSh per litre";
    fillRange($("fuelCc"));
    fillRange($("fuelExtra"));

    var a = state.from, b = state.to;
    var ready = !!(a && b && a !== b && straightKm(a, b) > 0.05);
    var key = ready ? pairKey(a, b) : "";
    var byRoad = ready && state.road && state.road.key === key;
    syncMap(a, b, byRoad ? state.road : null);
    $("fuelResult").classList.toggle("is-empty", !ready);
    if (!ready) {
      $("ansSub").textContent = !a || !b ? "Pick where you're going" : "Pick two different places";
      return;
    }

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
      getRoute(a, b).then(function (res) {
        if (res && state.from === a && state.to === b) { state.road = { key: key, km: res.km, minutes: res.minutes, line: res.line }; render(); }
      });
    }
  }

  // Sliders fill up to the thumb.
  function fillRange(el) {
    var pct = ((el.value - el.min) / (el.max - el.min)) * 100;
    el.style.setProperty("--fill", pct + "%");
  }

  function loadPrice() {
    var fuel = picked("fuel") || "Petrol";
    var town = priceTown(state.from);
    var note = $("fuelPriceNote");
    if (!state.priceTouched) $("fuelPrice").value = DEFAULT_PRICES[fuel];
    note.textContent = "Typical price";
    getPrices(town).then(function (res) {
      if ((picked("fuel") || "Petrol") !== fuel || priceTown(state.from) !== town) return;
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

  // Custom dropdowns (Fuel, Driving): a button and a list; the value lives in a hidden input.
  document.querySelectorAll("[data-dd]").forEach(function (dd) {
    var hid = dd.querySelector('input[type="hidden"]');
    var btn = dd.querySelector(".fuel-dd-btn");
    var val = dd.querySelector(".fuel-dd-val");
    var list = dd.querySelector(".fuel-dd-list");
    var opts = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
    var active = 0;

    function setActive(i) {
      active = Math.max(0, Math.min(opts.length - 1, i));
      opts.forEach(function (o, j) { o.classList.toggle("is-active", j === active); });
      btn.setAttribute("aria-activedescendant", opts[active].id);
      opts[active].scrollIntoView({ block: "nearest" });
    }
    function open() {
      document.querySelectorAll("[data-dd].is-open").forEach(function (o) { if (o !== dd) o.dispatchEvent(new Event("dd-close")); });
      dd.classList.add("is-open"); list.hidden = false; btn.setAttribute("aria-expanded", "true");
      setActive(Math.max(0, opts.findIndex(function (o) { return o.dataset.value === hid.value; })));
    }
    function close() {
      dd.classList.remove("is-open"); list.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.removeAttribute("aria-activedescendant");
    }
    function choose(o) {
      var changed = hid.value !== o.dataset.value;
      hid.value = o.dataset.value;
      val.textContent = o.querySelector("span").firstChild.textContent;
      opts.forEach(function (x) { x.setAttribute("aria-selected", x === o ? "true" : "false"); });
      close();
      if (changed) hid.dispatchEvent(new Event("input", { bubbles: true }));
    }

    dd.addEventListener("dd-close", close);
    btn.addEventListener("click", function () { dd.classList.contains("is-open") ? close() : open(); });
    opts.forEach(function (o) {
      o.addEventListener("mousedown", function (e) { e.preventDefault(); });
      o.addEventListener("click", function () { choose(o); btn.focus(); });
    });
    btn.addEventListener("keydown", function (e) {
      var isOpen = dd.classList.contains("is-open");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!isOpen) open(); else setActive(active + (e.key === "ArrowDown" ? 1 : -1));
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (isOpen) choose(opts[active]); else open();
      } else if (e.key === "Escape" && isOpen) { e.preventDefault(); close(); }
      else if (e.key === "Tab") close();
    });
    btn.addEventListener("blur", function () { setTimeout(function () { if (!dd.contains(document.activeElement)) close(); }, 0); });
    document.addEventListener("click", function (e) { if (!dd.contains(e.target)) close(); });
  });

  // People stepper
  form.querySelectorAll("[data-step]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = $("fuelPeople");
      input.value = Math.max(1, Math.min(8, (parseInt(input.value, 10) || 1) + Number(btn.dataset.step)));
      render();
    });
  });

  // ─── Place pickers (combobox) ─────────────────────────────────────────────
  // Known towns answer instantly; anything else is searched on OpenStreetMap.

  var lastField = "to";

  function townPicker(which) {
    var input = $(which === "from" ? "fuelFrom" : "fuelTo");
    var list = $(which === "from" ? "fuelFromList" : "fuelToList");
    var results = [], active = -1, timer = 0, ctl = null, searching = false, searched = false, enterWaiting = false;

    function close() { list.hidden = true; input.setAttribute("aria-expanded", "false"); active = -1; }
    function note(text) {
      var li = document.createElement("li");
      li.className = "fuel-town-note";
      li.setAttribute("role", "presentation");
      li.textContent = text;
      list.appendChild(li);
    }
    function paint() {
      list.innerHTML = "";
      results.forEach(function (p, i) {
        var li = document.createElement("li");
        li.id = input.id + "-opt-" + i;
        li.setAttribute("role", "option");
        li.className = "fuel-town-option";
        li.appendChild(document.createTextNode(p.name));
        if (p.sub) { var sm = document.createElement("small"); sm.textContent = p.sub; li.appendChild(sm); }
        li.addEventListener("mousedown", function (e) { e.preventDefault(); choose(p); });
        list.appendChild(li);
      });
      if (searching) note("Searching places\u2026");
      else if (searched && !results.length) note("No match yet. Add a town, or tap the map to drop a pin.");
      list.hidden = !list.children.length;
      input.setAttribute("aria-expanded", results.length ? "true" : "false");
      setActive(results.length ? Math.min(Math.max(active, 0), results.length - 1) : -1);
    }
    function search(q) {
      if (ctl) ctl.abort();
      ctl = window.AbortController ? new AbortController() : null;
      searching = true; searched = false;
      paint();
      remoteSearch(q, ctl ? ctl.signal : undefined).then(function (items) {
        if (input.value.trim() !== q) return;
        searching = false; searched = true;
        var seen = results.slice();
        (items || []).forEach(function (it) {
          var dupe = seen.some(function (p) { return p.key === it.key && straightKm(p, it) < 25; });
          if (!dupe && results.length < 8) results.push(it);
        });
        paint();
        if (enterWaiting && results.length) { enterWaiting = false; choose(results[0]); }
        else enterWaiting = false;
      }, function () { /* aborted by a newer search */ });
    }
    function show() {
      var q = input.value.trim();
      clearTimeout(timer);
      if (ctl) ctl.abort();
      searching = false; searched = false; enterWaiting = false;
      results = searchPlaces(q, 4);
      active = 0;
      paint();
      if (q.length >= 3) timer = setTimeout(function () { search(q); }, 380);
    }
    function setActive(i) {
      active = i;
      Array.prototype.forEach.call(list.querySelectorAll(".fuel-town-option"), function (li, j) { li.classList.toggle("is-active", j === i); li.setAttribute("aria-selected", j === i ? "true" : "false"); });
      if (i >= 0) input.setAttribute("aria-activedescendant", input.id + "-opt-" + i);
      else input.removeAttribute("aria-activedescendant");
    }
    function choose(p) {
      clearTimeout(timer);
      if (ctl) ctl.abort();
      searching = false;
      input.value = p.name;
      close();
      setPlace(which, p);
    }

    input.addEventListener("input", show);
    input.addEventListener("focus", function () { lastField = which; input.select(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" && results.length) { e.preventDefault(); setActive((active + 1) % results.length); }
      else if (e.key === "ArrowUp" && results.length) { e.preventDefault(); setActive((active - 1 + results.length) % results.length); }
      else if (e.key === "Enter") {
        e.preventDefault();
        if (!list.hidden && results[active]) choose(results[active]);
        else if (searching || timer) { enterWaiting = true; clearTimeout(timer); timer = 0; if (!searching && input.value.trim().length >= 2) search(input.value.trim()); }
      }
      else if (e.key === "Escape") close();
    });
    input.addEventListener("blur", function () {
      clearTimeout(timer);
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

  // ─── The map (Leaflet + OpenStreetMap) ────────────────────────────────────

  var map = null, mapLayer = null, mapSig = "";

  function pinIcon(letter, cls) {
    return L.divIcon({ className: "", html: '<span class="fuel-pin ' + cls + '">' + letter + "</span>", iconSize: [28, 28], iconAnchor: [14, 14] });
  }

  function dropPin(which, ll) {
    var p = makePlace("Dropped pin", ll.lat, ll.lng, "");
    setPlace(which, p);
    reverseName(ll.lat, ll.lng).then(function (l) {
      if (!l || !l.name || state[which] !== p) return;
      p.name = l.name; p.sub = l.sub; p.key = norm(l.name);
      pickers[which].set(p);
      if (which === "from") loadPrice(); else render();
    });
  }

  function initMap() {
    var el = $("fuelMap");
    if (!el || !window.L) { if (el) el.hidden = true; var h = document.querySelector(".fuel-map-hint"); if (h) h.hidden = true; return; }
    var touch = !!(L.Browser && L.Browser.mobile);
    map = L.map(el, { scrollWheelZoom: false, dragging: !touch, zoomSnap: 0.5 }).setView([-0.55, 37.4], 6);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    mapLayer = L.layerGroup().addTo(map);
    map.on("click", function (e) {
      var which = !state.from ? "from" : (!state.to ? "to" : lastField);
      dropPin(which, e.latlng);
    });
  }

  function syncMap(a, b, road) {
    if (!map) return;
    var sig = [a && a.lat, a && a.lng, b && b.lat, b && b.lng, road ? road.key : ""].join("|");
    if (sig === mapSig) return;
    var moved = mapSig.split("|").slice(0, 4).join("|") !== sig.split("|").slice(0, 4).join("|");
    mapSig = sig;
    mapLayer.clearLayers();
    var pts = [];
    [["from", a, "A", ""], ["to", b, "B", "fuel-pin--b"]].forEach(function (row) {
      var p = row[1];
      if (!p) return;
      pts.push([p.lat, p.lng]);
      var m = L.marker([p.lat, p.lng], { icon: pinIcon(row[2], row[3]), draggable: true, keyboard: false, title: row[0] === "from" ? "Start, drag to move" : "Destination, drag to move" }).addTo(mapLayer);
      m.on("dragstart", function () { lastField = row[0]; });
      m.on("dragend", function () { dropPin(row[0], m.getLatLng()); });
    });
    if (a && b) {
      if (road && road.line) { L.polyline(road.line, { color: "#007ffa", weight: 5, opacity: 0.9, lineCap: "round", lineJoin: "round" }).addTo(mapLayer); pts = pts.concat(road.line); }
      else L.polyline([[a.lat, a.lng], [b.lat, b.lng]], { color: "#007ffa", weight: 3, opacity: 0.6, dashArray: "6 8" }).addTo(mapLayer);
    }
    if (pts.length === 1) { if (moved) map.setView(pts[0], 10); }
    else if (pts.length > 1 && (moved || road)) map.fitBounds(L.latLngBounds(pts), { padding: [34, 34], maxZoom: 13 });
  }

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

  // ─── Start ────────────────────────────────────────────────────────────────

  pickers.from.set(state.from);
  pickers.to.set(state.to);
  initMap();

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
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries, obs) {
      if (entries[0].isIntersecting) { obs.disconnect(); start(); }
    }, { threshold: 0.35 }).observe(gauge);
  } else {
    start();
  }
})();
