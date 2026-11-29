// ---- Edit these to match your business -------------------------------
const CONFIG = {
  email: "bookings@example.com",   // where booking requests are sent
  phone: "070-000 00 00",
  services: {
    tea:  { name: "Afternoon tea with home-made cakes", price: 90,  times: ["14:00", "15:30"] },
    tour: { name: "Tour of Styrsö with hot glögg",      price: 115, times: ["11:00", "13:00"] },
  },
};
// ----------------------------------------------------------------------

// Tour stops. Coordinates are from OpenStreetMap (latitude, longitude).
const STOPS = [
  { name: "Bratten ferry pier", lat: 57.61609, lng: 11.79420, img: "images/ferry-pier.svg",
    text: "We meet the ferry from Saltholmen here and set off on foot. Styrsö has almost no cars, so the island is quiet and easy to walk." },
  { name: "Styrsö church and the village paths", lat: 57.61647, lng: 11.78337, img: "images/village-path.svg",
    text: "Narrow paths wind past the church, red and yellow wooden houses, old stone walls and gardens." },
  { name: "Uttervik: sea view and hot glögg", lat: 57.61263, lng: 11.75443, img: "images/glogg-on-the-rocks.svg",
    text: "On the west side the island opens up to a wide sea view (havsutsikt) over the skerries. We stop on the smooth granite rocks for hot glögg with almonds and raisins (alcohol-free is available)." },
  { name: "Tången pier", lat: 57.62149, lng: 11.76989, img: "images/afternoon-tea.svg",
    text: "The walk ends at Tången pier, with ferries back towards Saltholmen. Join us for afternoon tea with cinnamon buns and lussekatter afterwards if you like." },
];

// Contact details
document.getElementById("contact-email").textContent = CONFIG.email;
document.getElementById("contact-email").href = "mailto:" + CONFIG.email;
document.getElementById("contact-phone").textContent = CONFIG.phone;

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
  L.polyline(points, { color: "#a3322a", weight: 4, dashArray: "8 10", opacity: 0.85 }).addTo(map);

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
