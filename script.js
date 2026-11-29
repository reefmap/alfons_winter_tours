// ---- Edit these to match your business -------------------------------
const CONFIG = {
  email: "bookings@example.com",   // where booking requests are sent
  phone: "070-000 00 00",
  services: {
    // New Year's Eve only
    tea:  { name: "Afternoon tea with home-made cakes", times: ["14:00", "15:30"], days: ["2026-12-31"] },
    tour: { name: "Tour of Styrsö with hot glögg",      times: ["11:00", "13:00"], days: ["2026-12-31"] },
    skating: { name: "Ice skating on the lake",         times: ["10:00", "15:00"], days: ["2026-12-31"] },
    galtero: {
      name: "Nature walk on Galterö, Brännö", times: ["10:00", "12:00"], ferry: true,
      days: ["2027-01-01"], // New Year's Day only
      lunch: {
        title: "Lunch at Brännö Värdshus", per: "per person",
        note: "From the restaurant's menu (September 2026). Brännö Värdshus hasn't published opening hours after 13 December, so it may be closed on New Year's Day. We'll check, and if it's closed, bring a packed lunch.",
        options: [
          { label: "Bring your own packed lunch", price: 0 },
          { label: "Vegetarian lasagne", price: 189 },
          { label: "Wallenbergare (Swedish veal patty)", price: 235 },
          { label: "Fish and chips", price: 255 },
          { label: "Brännö burger", price: 255 },
          { label: "Fish and shellfish soup", price: 275 },
        ],
      },
    },
    vrango: {
      name: "Nature walk and sauna on Vrångö", times: ["10:00", "12:00"], ferry: true,
      days: ["2027-01-01"], // New Year's Day only
      lunch: {
        title: "Lunch on Vrångö", per: "per person",
        note: "Bring a packed lunch: the harbour restaurant (Hamnkrogen Lotsen) is closed from 20 December to late February, and no other place on Vrångö has said it's open on New Year's Day.",
        options: [
          { label: "Bring your own packed lunch", price: 0 },
        ],
      },
      sauna: {
        title: "Kajkanten sauna raft: wood-fired sauna and hot tub", per: "for the whole raft",
        note: "For 2 to 15 people, shared by your group. Prices from Kajkanten's website. On New Year's Day Kajkanten opens the raft to its overnight guests from 09:00 to 12:00; we'll ask whether we can book a slot, so the sauna isn't confirmed until we reply.",
        options: [
          { label: "No sauna", price: 0 },
          { label: "Morning, 09:00 to 12:00", price: 2500 },
          { label: "Afternoon, 13:00 to 17:00", price: 3500 },
          { label: "Evening, 18:00 to 23:00", price: 4250 },
        ],
      },
    },
    city: {
      name: "City trip: Röda Sten, Lindholmen food hall, skatepark and Karlatornet", times: ["10:00", "11:00"],
      days: ["2027-01-01"], // New Year's Day only
      // Shown on the card only (not chosen in the booking form)
      prices: [
        {
          title: "Ferries and tram (Västtrafik, zone A)", per: "per journey",
          note: "A single ticket lasts 90 minutes and covers the island ferry, the tram and the Älvsnabben river ferry from Klippan; with the walk at Röda Sten, plan on one ticket there and one back each. The short river ferry from Lindholmspiren to Stenpiren (line 286) is free. Prices from vasttrafik.se. Boats and trams run a holiday timetable on New Year's Day.",
          options: [
            { label: "Adult ticket", price: 38 },
            { label: "Youth ticket", price: 29 },
          ],
        },
        {
          title: "Karlatornet viewing deck (Gothenburg View, floor 69)", per: "",
          note: "Ticket prices change with the day and time and are shown when you book at gothenburgview.se. Its usual Friday hours are 10:00 to 23:00 and New Year's Day isn't listed as a change, but we'll check the booking calendar.",
          options: [{ label: "Entry ticket", priceText: "shown when booking" }],
        },
        {
          title: "Lunch and sights", per: "",
          note: "Lindholmen Street Food Market opens on Saturdays only (12:00 to 17:00), so it's closed on New Year's Day (a Friday). We'll find somewhere else that's open, or bring a packed lunch. The skatepark is outdoors and free.",
          options: [
            { label: "Street food market", priceText: "closed on New Year's Day" },
            { label: "Skateboarding park", priceText: "free" },
            { label: "Röda Sten walk and graffiti walls", priceText: "free" },
            { label: "Röda Sten art gallery", priceText: "closed on New Year's Day" },
          ],
        },
      ],
    },
  },
  // The only days you can book (value = year-month-day)
  days: [
    { value: "2026-12-31", label: "New Year's Eve, Thursday 31 December", eve: true },
    { value: "2027-01-01", label: "New Year's Day, Friday 1 January" },
  ],
};
// ----------------------------------------------------------------------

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
  const raised = Math.max(0, L.raised || 0);
  const pct = L.goal > 0 ? Math.min(100, Math.round((raised / L.goal) * 100)) : 0;
  document.getElementById("fund-fill").style.width = pct + "%";
  const bar = document.getElementById("fund-bar");
  bar.setAttribute("aria-valuemax", String(L.goal));
  bar.setAttribute("aria-valuenow", String(Math.min(raised, L.goal)));
  bar.setAttribute("aria-label", `Gaming laptop: ${fmt(raised)} of ${fmt(L.goal)} raised`);
  raisedEl.textContent = raised >= L.goal
    ? `Fully funded! ${fmt(raised)} raised. Thank you!`
    : `${fmt(raised)} of ${fmt(L.goal)} raised`;
})();

// ---- Map (Leaflet + OpenStreetMap) ----
// Routes the map can show. The glögg tour uses STOPS and TOUR_PATH (tour-path.js);
// the island and city trips come from routes.js (ROUTES).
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
  shoeField.hidden = svcKey !== "skating";
  ferryField.hidden = !svc.ferry;
  lunchField.hidden = !svc.lunch;
  saunaField.hidden = !svc.sauna;
  extrasFields.hidden = !svc.ferry && !svc.lunch && !svc.sauna;
  if (svcKey !== lastService) {
    fillOptions(lunchSelect, svc.lunch);
    fillOptions(saunaSelect, svc.sauna);
    lastService = svcKey;
  }
  updateExtrasTotal();
}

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

// Lunch is priced per person and the sauna raft per group, so show the total for the booking
function updateExtrasTotal() {
  const svc = CONFIG.services[selectedService()];
  const people = parseInt(peopleInput.value, 10) || 0;
  const lunch = chosen(svc.lunch, lunchSelect);
  const sauna = chosen(svc.sauna, saunaSelect);
  const total = (lunch ? lunch.price * people : 0) + (sauna ? sauna.price : 0);
  extrasTotal.hidden = !total;
  extrasTotal.textContent = total ? `Lunch and sauna: ${fmtKr(total)} in total (the venues' prices)` : "";
  return { lunch, sauna, total };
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
lunchSelect.addEventListener("change", updateExtrasTotal);
saunaSelect.addEventListener("change", updateExtrasTotal);
peopleInput.addEventListener("input", updateExtrasTotal);
refreshServices();

// "Book" buttons on the activity cards pre-select the activity
document.querySelectorAll("[data-service]").forEach((a) =>
  a.addEventListener("click", () => {
    const radio = form.querySelector(`input[name="service"][value="${a.dataset.service}"]`);
    if (!radio) return;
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
  const skating = selectedService() === "skating";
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

  const { lunch, sauna, total } = updateExtrasTotal();
  if (lunch && lunch.eveOnly && !day.eve) {
    errorEl.textContent = `${lunch.label.replace("Kajkanten ", "Kajkanten's ")} is only for New Year's Eve. Please choose New Year's Eve or another lunch.`;
    return;
  }
  if (lunch && lunch.minPeople && people < lunch.minPeople) {
    errorEl.textContent = `${lunch.label.replace("Kajkanten ", "Kajkanten's ")} is for ${lunch.minPeople} people or more. Please choose another lunch.`;
    return;
  }

  const niceDate = `${day.label} ${day.value.slice(0, 4)}`;

  const subject = `Booking request: ${svc.name}, ${niceDate} at ${timeSelect.value}`;
  const body = [
    "Hello,",
    "",
    "I would like to book:",
    `  ${svc.name}`,
    `  Date: ${niceDate}`,
    `  Time: ${timeSelect.value}`,
    `  People: ${people}`,
    skating ? `  Shoe sizes (EU): ${sizes.join(", ")}` : "",
    svc.ferry ? `  Ferry from: ${ferrySelect.value}` : "",
    lunch ? `  Lunch: ${lunch.label}${lunch.price ? ` (${fmtKr(lunch.price)} x ${people} = ${fmtKr(lunch.price * people)})` : ""}` : "",
    sauna && sauna.price ? `  Sauna raft: ${sauna.label} (${fmtKr(sauna.price)})` : "",
    total ? `  Lunch and sauna in total: ${fmtKr(total)}` : "",
    "",
    `Name: ${name}`,
    phone ? `Phone: ${phone}` : "",
    note ? `\nNote: ${note}` : "",
    "",
    "Thank you!",
  ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");

  window.location.href =
    `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
