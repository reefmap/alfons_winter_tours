// ---- Edit these to match your business -------------------------------
const CONFIG = {
  email: "bookings@example.com",   // where booking requests are sent
  phone: "070-000 00 00",
  swish: "",                       // your Swish number for donations, e.g. "123 456 78 90" (empty = "coming soon")
  services: {
    tea:  { name: "Afternoon tea with home-made cakes", price: 90,  times: ["14:00", "15:30"] },
    tour: { name: "Tour of Styrsö with hot glögg",      price: 115, times: ["11:00", "13:00"] },
  },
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
  { name: "Brännholmsviken: more glögg by the sea", lat: 57.60063, lng: 11.77273, img: "images/havsutsikt.svg",
    text: "We walk up to Brännholmsviken in the south for more glögg and a wide sea view (havsutsikt) over the skerries." },
  { name: "Stora Rös: glögg on the hilltop", lat: 57.60967, lng: 11.78474, img: "images/sunset-bench.svg",
    text: "On to Stora Rös, a hilltop with an ancient stone cairn and views across the island, for another cup of glögg." },
  { name: "The lake: ice skating", lat: 57.61069, lng: 11.78890, img: "images/ice-skating.svg",
    text: "Down to the lake for ice skating. We bring the skates. We only go on the ice when it is thick enough to be safe." },
];

// Contact details
document.getElementById("contact-email").textContent = CONFIG.email;
document.getElementById("contact-email").href = "mailto:" + CONFIG.email;
document.getElementById("contact-phone").textContent = CONFIG.phone;

// ---- Donations (Swish) ----
if (CONFIG.swish) {
  document.getElementById("swish-number").textContent = CONFIG.swish;
} else {
  document.getElementById("swish-number").textContent = "Swish number coming soon";
  document.getElementById("copy-swish").hidden = true;
}
const amountButtons = document.querySelectorAll(".amount");
const otherAmount = document.getElementById("donate-other");
const amountEl = document.getElementById("donate-amount");

function setAmount(kr) {
  amountEl.textContent = kr ? `${kr} kr` : "any amount";
}
amountButtons.forEach((b) =>
  b.addEventListener("click", () => {
    amountButtons.forEach((x) => x.classList.toggle("active", x === b));
    otherAmount.value = "";
    setAmount(b.dataset.amount);
  })
);
otherAmount.addEventListener("input", () => {
  const kr = parseInt(otherAmount.value, 10);
  amountButtons.forEach((x) => x.classList.remove("active"));
  setAmount(Number.isInteger(kr) && kr > 0 ? kr : null);
});
document.getElementById("copy-swish").addEventListener("click", async () => {
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(CONFIG.swish.replace(/\s/g, ""));
    status.textContent = "Number copied. Paste it into Swish.";
  } catch {
    status.textContent = "Couldn't copy automatically. Please type the number into Swish.";
  }
});

// ---- Map (Leaflet + OpenStreetMap) ----
const stopList = document.getElementById("stop-list");
const markers = [];

function showStop(i, fromMap) {
  const s = STOPS[i];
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

STOPS.forEach((s, i) => {
  const li = document.createElement("li");
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = s.name;
  b.addEventListener("click", () => showStop(i));
  li.appendChild(b);
  stopList.appendChild(li);
});

if (window.L) {
  const map = L.map("leaflet-map", { scrollWheelZoom: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  const points = STOPS.map((s) => [s.lat, s.lng]);
  // Walking route along the real paths (tour-path.js); straight lines between stops if it's missing
  const path = (typeof TOUR_PATH !== "undefined" && TOUR_PATH.length) ? TOUR_PATH : [...points, points[0]];
  L.polyline(path, { color: "#ffffff", weight: 8, opacity: 0.7 }).addTo(map);
  L.polyline(path, { color: "#a3322a", weight: 4, dashArray: "8 8", opacity: 0.95 }).addTo(map);

  STOPS.forEach((s, i) => {
    const icon = L.divIcon({ className: "stop-marker", html: String(i + 1), iconSize: [36, 36], iconAnchor: [18, 18] });
    const m = L.marker([s.lat, s.lng], { icon, title: s.name, alt: `Stop ${i + 1}: ${s.name}` })
      .addTo(map)
      .bindPopup(`<strong>${i + 1}. ${s.name}</strong>`);
    m.on("click", () => showStop(i, true));
    markers.push(m);
  });

  // Fit the island once the page layout is final (the map may be laid out at zero size at first)
  const bounds = L.latLngBounds(points).pad(0.2);
  const fit = () => { map.invalidateSize(); map.fitBounds(bounds); };
  map.setView(bounds.getCenter(), 14);
  if (document.readyState === "complete") fit();
  else window.addEventListener("load", fit);
} else {
  document.getElementById("leaflet-map").innerHTML =
    '<p class="map-offline">The map needs an internet connection. The tour stops are listed below.</p>';
}
showStop(0, true);

// ---- Booking form ----
const form = document.getElementById("booking-form");
const timeSelect = document.getElementById("time");
const dateInput = document.getElementById("date");
const peopleInput = document.getElementById("people");
const totalEl = document.getElementById("total");
const errorEl = document.getElementById("form-error");

function selectedService() {
  return form.querySelector('input[name="service"]:checked').value;
}

function localDateString(d) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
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
}

function refreshTotal() {
  const svc = CONFIG.services[selectedService()];
  const n = parseInt(peopleInput.value, 10);
  if (!Number.isInteger(n) || n < 1) {
    totalEl.textContent = "";
    return;
  }
  totalEl.textContent = `Estimated total: ${n} × ${svc.price} kr = ${n * svc.price} kr (negotiable)`;
}

dateInput.min = localDateString(new Date());
form.querySelectorAll('input[name="service"]').forEach((r) =>
  r.addEventListener("change", () => { refreshTimes(); refreshTotal(); })
);
peopleInput.addEventListener("input", refreshTotal);
refreshTimes();
refreshTotal();

// "Book" buttons on the service cards pre-select the service
document.querySelectorAll("[data-service]").forEach((a) =>
  a.addEventListener("click", () => {
    const radio = form.querySelector(`input[name="service"][value="${a.dataset.service}"]`);
    if (radio) { radio.checked = true; refreshTimes(); refreshTotal(); }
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

  const missing = [];
  if (!date) missing.push("a date");
  else if (date < dateInput.min) missing.push("a date that isn't in the past");
  if (!Number.isInteger(people) || people < 1 || people > 20) missing.push("the number of people (1 to 20)");
  if (!name) missing.push("your name");
  if (missing.length) {
    const list = missing.length > 1
      ? missing.slice(0, -1).join(", ") + " and " + missing[missing.length - 1]
      : missing[0];
    errorEl.textContent = "Please add " + list + ".";
    return;
  }

  const niceDate = new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  const subject = `Booking request: ${svc.name}, ${niceDate} at ${timeSelect.value}`;
  const body = [
    "Hello,",
    "",
    "I would like to book:",
    `  ${svc.name}`,
    `  Date: ${niceDate}`,
    `  Time: ${timeSelect.value}`,
    `  People: ${people}`,
    `  Estimated total: ${people * svc.price} kr`,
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
