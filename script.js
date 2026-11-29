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

const STOPS = [
  { title: "1. Bratten ferry pier", img: "images/ferry-pier.svg",
    text: "We meet the ferry from Saltholmen and set off on foot. Styrsö has almost no cars, so the island is quiet and easy to walk." },
  { title: "2. The village paths", img: "images/village-path.svg",
    text: "Narrow paths wind between red and yellow wooden houses, old stone walls and gardens." },
  { title: "3. The lookout hill", img: "images/havsutsikt.svg",
    text: "A short climb up smooth granite to the best sea view (havsutsikt) on the island, out over the skerries to the open sea." },
  { title: "4. The western rocks", img: "images/sunset-bench.svg",
    text: "Our favourite spot for the low winter sun. Time for a cup of hot glögg with almonds and raisins." },
  { title: "5. Glögg on the granite", img: "images/glogg-on-the-rocks.svg",
    text: "A second round of glögg (alcohol-free is available) while we share stories about island life." },
  { title: "6. Tången and afternoon tea", img: "images/afternoon-tea.svg",
    text: "The walk ends near Tången pier. Stay on for afternoon tea with cinnamon buns and lussekatter if you like." },
];

// Contact details
document.getElementById("contact-email").textContent = CONFIG.email;
document.getElementById("contact-email").href = "mailto:" + CONFIG.email;
document.getElementById("contact-phone").textContent = CONFIG.phone;

// ---- Map stops ----
const stopButtons = document.querySelectorAll(".stop");
function showStop(i) {
  const s = STOPS[i];
  document.getElementById("stop-img").src = s.img;
  document.getElementById("stop-title").textContent = s.title;
  document.getElementById("stop-text").textContent = s.text;
  stopButtons.forEach((b, j) => b.classList.toggle("active", j === i));
}
stopButtons.forEach((b) => b.addEventListener("click", () => showStop(Number(b.dataset.stop))));
showStop(0);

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
