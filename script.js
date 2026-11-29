// Tour stops, in walking order. Coordinates are from OpenStreetMap (latitude, longitude).
// The tour is a loop: it ends back at the first stop.
const STOPS = [
  { name: "Madvägen: start and finish", lat: 57.61509, lng: 11.78576, img: "images/village-path.svg",
    text: "We meet on Madvägen in the middle of the island. Styrsö has almost no cars, so the walk is quiet and easy. The tour ends back here." },
  { name: "Halsvik: first glögg stop", lat: 57.61252, lng: 11.77059, img: "images/glogg-on-the-rocks.svg",
    text: "We walk down to Halsvik for our first pause with hot glögg, almonds and raisins (alcohol-free is available), looking out over the water." },
  { name: "Ämneviksvallen: a game of football", lat: 57.61069, lng: 11.77637, img: "images/football.svg",
    text: "Up to the island's football pitch for a friendly kick-about to warm up. Everyone can join in, or cheer from the side." },
  { name: "Brännholmsviken: sausage grilling and glögg", lat: 57.60063, lng: 11.77273, img: "images/sausage-grilling.svg",
    text: "We walk on to Brännholmsviken in the south, light a fire on the rocks and grill sausages, with more glögg and a wide sea view (havsutsikt) over the skerries." },
  { name: "Stora Rös: glögg on the hilltop", lat: 57.60967, lng: 11.78474, img: "images/sunset-bench.svg",
    text: "On to Stora Rös, a hilltop with an ancient stone cairn and views across the island, for a last cup of glögg before we walk back to Madvägen." },
];

// Contact details
document.getElementById("contact-email").textContent = CONFIG.email;
document.getElementById("contact-email").href = "mailto:" + CONFIG.email;
document.getElementById("contact-phone").textContent = CONFIG.phone;

// ---- Laptop fund (progress comes from wishlist-data.js) ----
(function () {
  const raisedEl = document.getElementById("fund-raised");
  if (typeof WISHLIST === "undefined" || !WISHLIST.laptop) {
    raisedEl.textContent = "See the wish list for how it's going.";
    return;
  }
  const L = WISHLIST.laptop;
  const fmt = (n) => n.toLocaleString("sv-SE") + " kr";
  const paidPledges = (L.pledges || []).filter((p) => p.paid).reduce((t, p) => t + (p.amount || 0), 0);
  const raised = Math.max(0, (L.raised || 0) + paidPledges);
  const pct = L.goal > 0 ? Math.min(100, Math.round((raised / L.goal) * 100)) : 0;
  document.getElementById("fund-fill").style.width = pct + "%";
  const bar = document.getElementById("fund-bar");
  bar.setAttribute("aria-valuemax", String(L.goal));
  bar.setAttribute("aria-valuenow", String(Math.min(raised, L.goal)));
  bar.setAttribute("aria-label", `${L.name}: ${fmt(raised)} of ${fmt(L.goal)} raised`);
  raisedEl.textContent = raised >= L.goal
    ? `Fully funded! ${fmt(raised)} raised. Thank you!`
    : `${fmt(raised)} of ${fmt(L.goal)} raised`;
})();

// ---- Map (Leaflet + OpenStreetMap) ----
// Routes the map can show. The glögg tour uses STOPS and TOUR_PATH (tour-path.js);
// the island walks come from routes.js (ROUTES).
const ALL_ROUTES = [
  {
    key: "tour", name: "Glögg tour on Styrsö", stops: STOPS,
    legs: [{ mode: "walk", path: (typeof TOUR_PATH !== "undefined" && TOUR_PATH.length)
      ? TOUR_PATH : [...STOPS.map((s) => [s.lat, s.lng]), [STOPS[0].lat, STOPS[0].lng]] }],
  },
  ...(typeof ROUTES !== "undefined" ? ROUTES : []),
];
const LEG_STYLE = {
  walk:  { color: "#a3322a", dashArray: "8 8" },
  ferry: { color: "#1f6fb2", dashArray: "2 9" },
  tram:  { color: "#2e7d32", dashArray: "14 7" },
};

const stopList = document.getElementById("stop-list");
const routePicker = document.getElementById("route-picker");
let markers = [];
let currentRoute = ALL_ROUTES[0];
let map = null;
let routeLayer = null;

function showStop(i, fromMap) {
  const s = currentRoute.stops[i];
  document.getElementById("stop-img").src = s.img;
  document.getElementById("stop-img").alt = s.name;
  document.getElementById("stop-title").textContent = `${i + 1}. ${s.name}`;
  document.getElementById("stop-text").textContent = s.text;
  stopList.querySelectorAll("button").forEach((b, j) => b.classList.toggle("active", j === i));
  markers.forEach((m, j) => {
    const el = m.getElement && m.getElement();
    if (el) el.classList.toggle("active", j === i);
  });
  if (markers[i] && !fromMap) markers[i].openPopup();
}

function drawRoute(route) {
  currentRoute = route;
  routePicker.querySelectorAll("button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.route === route.key)));

  stopList.innerHTML = "";
  route.stops.forEach((s, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = s.name;
    b.addEventListener("click", () => showStop(i));
    li.appendChild(b);
    stopList.appendChild(li);
  });

  markers = [];
  if (map) {
    routeLayer.clearLayers();
    const all = [];
    route.legs.forEach((leg) => {
      const style = LEG_STYLE[leg.mode] || LEG_STYLE.walk;
      L.polyline(leg.path, { color: "#ffffff", weight: 8, opacity: 0.7 }).addTo(routeLayer);
      L.polyline(leg.path, { color: style.color, weight: 4, dashArray: style.dashArray, opacity: 0.95 }).addTo(routeLayer);
      all.push(...leg.path);
    });
    route.stops.forEach((s, i) => {
      const icon = L.divIcon({ className: "stop-marker", html: String(i + 1), iconSize: [36, 36], iconAnchor: [18, 18] });
      const m = L.marker([s.lat, s.lng], { icon, title: s.name, alt: `Stop ${i + 1}: ${s.name}` })
        .addTo(routeLayer)
        .bindPopup(`<strong>${i + 1}. ${s.name}</strong>`);
      m.on("click", () => showStop(i, true));
      markers.push(m);
      all.push([s.lat, s.lng]);
    });
    map.invalidateSize();
    map.fitBounds(L.latLngBounds(all).pad(0.12));
  }
  showStop(0, true);
}

ALL_ROUTES.forEach((r) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "route-button";
  b.dataset.route = r.key;
  b.textContent = r.name;
  b.addEventListener("click", () => drawRoute(r));
  routePicker.appendChild(b);
});

if (window.L) {
  map = L.map("leaflet-map", { scrollWheelZoom: false });
  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  // If the map pictures can't load (no internet, or the page was opened as a file
  // rather than from its web address), say so instead of showing an empty box.
  let tileWarned = false;
  tiles.on("tileerror", () => {
    if (tileWarned) return;
    tileWarned = true;
    const note = document.createElement("p");
    note.className = "map-tile-warning";
    note.textContent = location.protocol === "file:"
      ? "The map can't load when the page is opened as a file. Open the website from its web address to see it."
      : "The map couldn't load. Check your internet connection and reload the page.";
    document.getElementById("leaflet-map").appendChild(note);
  });

  routeLayer = L.layerGroup().addTo(map);
  map.setView([STOPS[0].lat, STOPS[0].lng], 14);
  // Draw once the page layout is final (the map may be laid out at zero size at first)
  if (document.readyState === "complete") drawRoute(currentRoute);
  else { drawRoute(currentRoute); window.addEventListener("load", () => drawRoute(currentRoute)); }
} else {
  document.getElementById("leaflet-map").innerHTML =
    '<p class="map-offline">The map needs an internet connection. The stops are listed below.</p>';
  drawRoute(currentRoute);
}

// ---- Booking form ----
const form = document.getElementById("booking-form");
const timeSelect = document.getElementById("time");
const dateInput = document.getElementById("date");
const peopleInput = document.getElementById("people");
const errorEl = document.getElementById("form-error");

function selectedService() {
  return form.querySelector('input[name="service"]:checked').value;
}

// New Year's Eve is made of parts (skating, tour, tea, fireworks) that can be ticked or skipped.
// This works out what the booking needs from the parts that are ticked.
const partBoxes = [...form.querySelectorAll('input[name="part"]')];
function activeParts() {
  const svc = CONFIG.services[selectedService()];
  return svc.parts ? partBoxes.filter((b) => b.checked).map((b) => b.value) : null;
}
function needs() {
  const key = selectedService();
  const svc = CONFIG.services[key];
  const parts = activeParts();
  const list = parts ? parts.map((p) => CONFIG.services[p]) : [svc];
  return {
    parts,
    shoes: list.some((p) => p.shoes),
    ferry: list.some((p) => p.ferry),
    travelPerPerson: list.reduce((t, p) => t + (p.travelPerPerson || 0), 0),
  };
}

function refreshTimes() {
  const svc = CONFIG.services[selectedService()];
  const previous = timeSelect.value;
  timeSelect.innerHTML = "";
  svc.times.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    timeSelect.appendChild(opt);
  });
  if (svc.times.includes(previous)) timeSelect.value = previous;
  // Shoe sizes only for skating (we fetch skates to fit from Fritidsbanken);
  // ferry pier, lunch and sauna only for the island trips that have them
  const svcKey = selectedService();
  const need = needs();
  nyeParts.hidden = !svc.parts;
  timeField.hidden = Boolean(svc.parts);   // each part has its own fixed time
  shoeField.hidden = !need.shoes;
  ferryField.hidden = !need.ferry;
  lunchField.hidden = !svc.lunch;
  saunaField.hidden = !svc.sauna;
  extrasFields.hidden = !need.ferry && !svc.lunch && !svc.sauna;
  if (svcKey !== lastService) {
    fillOptions(lunchSelect, svc.lunch);
    fillOptions(saunaSelect, svc.sauna);
    lastService = svcKey;
  }
  updateExtrasTotal();
}

const nyeParts = document.getElementById("nye-parts");
const timeField = document.getElementById("time-field");
const shoeField = document.getElementById("shoe-sizes-field");
const shoeInput = document.getElementById("shoe-sizes");
const extrasFields = document.getElementById("extras-fields");
const ferryField = document.getElementById("ferry-field");
const ferrySelect = document.getElementById("ferry");
const lunchField = document.getElementById("lunch-field");
const lunchSelect = document.getElementById("lunch");
const saunaField = document.getElementById("sauna-field");
const saunaSelect = document.getElementById("sauna");
const extrasTotal = document.getElementById("extras-total");
let lastService = null;

const fmtKr = (n) => n.toLocaleString("sv-SE") + " kr";
const eveOnlyText = (o) => (o.eveOnly ? " (New Year's Eve only)" : "");

function fillOptions(select, list) {
  select.innerHTML = "";
  (list ? list.options : []).forEach((o, i) => {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = o.price ? `${o.label}: ${fmtKr(o.price)}${eveOnlyText(o)}` : o.label;
    select.appendChild(opt);
  });
}

function chosen(list, select) {
  return list ? list.options[Number(select.value)] || list.options[0] : null;
}

// Lunch and tickets are priced per person and the sauna raft per group,
// so show the estimated cost for the whole booking
function updateExtrasTotal() {
  const svc = CONFIG.services[selectedService()];
  const people = parseInt(peopleInput.value, 10) || 0;
  const lunch = chosen(svc.lunch, lunchSelect);
  const sauna = chosen(svc.sauna, saunaSelect);
  const travel = needs().travelPerPerson * people;
  const total = (lunch ? lunch.price * people : 0) + (sauna ? sauna.price : 0) + travel;
  extrasTotal.hidden = !total;
  extrasTotal.textContent = total
    ? `Estimated cost: ${fmtKr(total)} in total${travel ? ", including Västtrafik tickets at the adult price" : ""}`
    : "";
  return { lunch, sauna, travel, total };
}

// Price lists on the activity cards, from CONFIG so the card and the form always agree
document.querySelectorAll("[data-prices]").forEach((box) => {
  const svc = CONFIG.services[box.dataset.prices];
  [svc.lunch, svc.sauna, ...(svc.prices || [])].filter(Boolean).forEach((list) => {
    const title = document.createElement("p");
    title.className = "price-title";
    title.textContent = list.title;
    const ul = document.createElement("ul");
    ul.className = "price-list";
    list.options.filter((o) => o.price || o.priceText).forEach((o) => {
      const li = document.createElement("li");
      li.append(o.label + eveOnlyText(o) + " ");
      const price = document.createElement("strong");
      price.className = "price";
      price.textContent = o.priceText || `${fmtKr(o.price)} ${list.per}`.trim();
      li.append(price);
      ul.append(li);
    });
    const note = document.createElement("p");
    note.className = "price-note";
    note.textContent = list.note;
    box.append(title, ul, note);
  });
});

// Optional promise towards Alfons's laptop (amounts come from wishlist-data.js)
const laptopSelect = document.getElementById("laptop-amount");
(function () {
  const none = document.createElement("option");
  none.value = "0";
  none.textContent = "Not this time";
  laptopSelect.appendChild(none);
  ((typeof WISHLIST !== "undefined" && WISHLIST.laptop && WISHLIST.laptop.amounts) || []).forEach((n) => {
    const opt = document.createElement("option");
    opt.value = String(n);
    opt.textContent = fmtKr(n);
    laptopSelect.appendChild(opt);
  });
})();

// Read EU shoe sizes such as "38, 41, 44.5" into a list of numbers
function parseShoeSizes(text) {
  return (text.match(/\d+(?:[.,]5)?/g) || []).map((s) => parseFloat(s.replace(",", ".")));
}

// The day is chosen first; only the activities that run on that day are offered
function runsOn(svc, day) {
  return !svc.days || svc.days.includes(day);
}
CONFIG.days.forEach((d) => {
  const opt = document.createElement("option");
  opt.value = d.value;
  opt.textContent = d.label;
  dateInput.appendChild(opt);
});
function refreshServices() {
  const radios = [...form.querySelectorAll('input[name="service"]')];
  radios.forEach((r) => {
    r.closest("label").hidden = !runsOn(CONFIG.services[r.value], dateInput.value);
  });
  const checked = radios.find((r) => r.checked);
  if (!checked || checked.closest("label").hidden) {
    const first = radios.find((r) => !r.closest("label").hidden);
    if (first) first.checked = true;
  }
  refreshTimes();
}
dateInput.addEventListener("change", refreshServices);
form.querySelectorAll('input[name="service"]').forEach((r) =>
  r.addEventListener("change", refreshTimes)
);
partBoxes.forEach((b) => b.addEventListener("change", refreshTimes));
lunchSelect.addEventListener("change", updateExtrasTotal);
saunaSelect.addEventListener("change", updateExtrasTotal);
peopleInput.addEventListener("input", updateExtrasTotal);
refreshServices();

// "Book" buttons on the activity cards pre-select the activity
document.querySelectorAll("[data-service]").forEach((a) =>
  a.addEventListener("click", () => {
    let radio = form.querySelector(`input[name="service"][value="${a.dataset.service}"]`);
    if (!radio) {
      // A part of New Year's Eve: choose New Year's Eve with only that part ticked
      const part = partBoxes.find((b) => b.value === a.dataset.service);
      if (!part) return;
      partBoxes.forEach((b) => { b.checked = b === part; });
      radio = form.querySelector('input[name="service"][value="nye"]');
    } else if (radio.value === "nye") {
      partBoxes.forEach((b) => { b.checked = true; });
    }
    // If the activity doesn't run on the chosen day, switch to a day it does run on
    const svc = CONFIG.services[radio.value];
    if (!runsOn(svc, dateInput.value)) { dateInput.value = svc.days[0]; }
    radio.checked = true;
    refreshServices();
  })
);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const note = document.getElementById("note").value.trim();
  const date = dateInput.value;
  const people = parseInt(peopleInput.value, 10);
  const svc = CONFIG.services[selectedService()];

  const day = CONFIG.days.find((d) => d.value === date && runsOn(svc, d.value));
  const missing = [];
  if (!day) missing.push("a day");
  if (!Number.isInteger(people) || people < 1 || people > 20) missing.push("the number of people (1 to 20)");
  const need = needs();
  if (need.parts && !need.parts.length) missing.push("at least one part of the day");
  const skating = need.shoes;
  const sizes = skating ? parseShoeSizes(shoeInput.value) : [];
  if (skating && !sizes.length) missing.push("everyone's shoe size");
  if (!name) missing.push("your name");
  if (missing.length) {
    const list = missing.length > 1
      ? missing.slice(0, -1).join(", ") + " and " + missing[missing.length - 1]
      : missing[0];
    errorEl.textContent = "Please add " + list + ".";
    return;
  }
  if (skating) {
    if (sizes.some((s) => s < 20 || s > 50)) {
      errorEl.textContent = "Please check the shoe sizes. Use EU sizes, between 20 and 50.";
      return;
    }
    if (sizes.length !== people) {
      errorEl.textContent = `Please give one shoe size for each person: ${people} ${people === 1 ? "person" : "people"}, ${sizes.length} ${sizes.length === 1 ? "size" : "sizes"} so far.`;
      return;
    }
  }

  const { lunch, sauna, travel, total } = updateExtrasTotal();
  if (lunch && lunch.eveOnly && !day.eve) {
    errorEl.textContent = `${lunch.label.replace("Kajkanten ", "Kajkanten's ")} is only for New Year's Eve. Please choose New Year's Eve or another lunch.`;
    return;
  }
  if (lunch && lunch.minPeople && people < lunch.minPeople) {
    errorEl.textContent = `${lunch.label.replace("Kajkanten ", "Kajkanten's ")} is for ${lunch.minPeople} people or more. Please choose another lunch.`;
    return;
  }

  const niceDate = `${day.label} ${day.value.slice(0, 4)}`;

  const partLines = need.parts
    ? need.parts.map((p) => `    ${CONFIG.services[p].times[0]}  ${CONFIG.services[p].name}`)
    : [];
  const skipped = need.parts
    ? CONFIG.services.nye.parts.filter((p) => !need.parts.includes(p)).map((p) => CONFIG.services[p].name)
    : [];
  const subject = need.parts
    ? `Booking request: New Year's Eve (${need.parts.length === CONFIG.services.nye.parts.length ? "the whole day" : need.parts.length + " of " + CONFIG.services.nye.parts.length + " parts"}), ${niceDate.replace(/^New Year's (Eve|Day), /, "")}`
    : `Booking request: ${svc.name}, ${niceDate.replace(/^New Year's (Eve|Day), /, "")} at ${timeSelect.value}`;
  // Every line here is a detail Alfons needs; empty ones (things this booking doesn't have) are dropped
  const details = [
    `  ${svc.name}`,
    `  Date: ${niceDate}`,
    need.parts ? "  Parts of the day:" : `  Time: ${timeSelect.value}`,
    ...partLines,
    skipped.length ? `  Not joining: ${skipped.join("; ")}` : "",
    `  People: ${people}`,
    skating ? `  Shoe sizes (EU), for the skates: ${sizes.join(", ")}` : "",
    need.ferry ? `  Ferry from: ${ferrySelect.value}` : "",
    lunch ? `  Lunch: ${lunch.label}${lunch.price ? ` (${fmtKr(lunch.price)} x ${people} = ${fmtKr(lunch.price * people)})` : ""}` : "",
    sauna && sauna.price ? `  Sauna raft: ${sauna.label} (${fmtKr(sauna.price)}), to be confirmed with Kajkanten` : "",
    travel ? `  Tickets: about ${fmtKr(travel)} (adult price, there and back)` : "",
    `  Estimated cost: ${total ? fmtKr(total) : "nothing extra"}`,
  ].filter(Boolean);
  const laptopAmount = parseInt(laptopSelect.value, 10) || 0;
  const body = [
    "Hello,",
    "",
    "I would like to book:",
    ...details,
    "",
    laptopAmount ? `Laptop fund: I'd like to chip in ${fmtKr(laptopAmount)} towards Alfons's laptop (not included in the estimated cost above).` : "",
    "",
    `Name: ${name}`,
    phone ? `Phone: ${phone}` : "",
    note ? `Note: ${note}` : "",
    "",
    "Thank you!",
  ].filter((l, i, a) => !(l === "" && (a[i - 1] === "" || i === a.length - 1))).join("\n");

  window.location.href =
    `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
