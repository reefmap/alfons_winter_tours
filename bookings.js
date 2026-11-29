// Builds the "Who's booked" page from bookings-data.js, grouped by day
(function () {
  const kr = (n) => n.toLocaleString("sv-SE") + " kr";
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const list = (typeof BOOKINGS !== "undefined" ? BOOKINGS : [])
    .filter((b) => b && b.name && b.day && b.activity);

  const summary = document.getElementById("bk-summary");
  const daysBox = document.getElementById("bk-days");
  const sum = (items, f) => items.reduce((t, b) => t + (Number(f(b)) || 0), 0);

  if (!list.length) {
    summary.appendChild(el("p", "bk-empty", "No bookings yet."));
    return;
  }
  const people = sum(list, (b) => b.people);
  const cost = sum(list, (b) => b.cost);
  const unpaid = sum(list.filter((b) => !b.paid), (b) => b.cost);
  summary.appendChild(el("p", null,
    `${list.length} ${list.length === 1 ? "booking" : "bookings"}, ${people} ${people === 1 ? "person" : "people"}, ` +
    `estimated cost ${kr(cost)}` + (unpaid ? ` (${kr(unpaid)} not paid yet)` : "")));

  CONFIG.days.forEach((day) => {
    const items = list.filter((b) => b.day === day.value);
    if (!items.length) return;
    const section = el("section", "bk-day");
    section.appendChild(el("h2", null, day.label));
    const table = el("table", "bk-table");
    const head = el("tr");
    ["Name", "Activity", "People", "Estimated cost", "Paid"].forEach((h) => head.appendChild(el("th", null, h)));
    const thead = el("thead"); thead.appendChild(head); table.appendChild(thead);
    const tbody = el("tbody");
    items.forEach((b) => {
      const svc = CONFIG.services[b.activity];
      const tr = el("tr");
      tr.appendChild(el("td", null, b.name));
      tr.appendChild(el("td", null, b.what ? `${svc ? svc.name : ""}: ${b.what}` : svc ? svc.name : "Activity to be confirmed"));
      tr.appendChild(el("td", "bk-num", String(b.people || 0)));
      tr.appendChild(el("td", "bk-num", b.cost ? kr(b.cost) : "nothing extra"));
      tr.appendChild(el("td", b.paid ? "bk-paid" : "bk-unpaid", b.cost ? (b.paid ? "✓ Paid" : "Not yet") : ""));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    const foot = el("tr", "bk-total");
    foot.appendChild(el("td", null, "Total"));
    foot.appendChild(el("td"));
    foot.appendChild(el("td", "bk-num", String(sum(items, (b) => b.people))));
    foot.appendChild(el("td", "bk-num", kr(sum(items, (b) => b.cost))));
    foot.appendChild(el("td"));
    const tfoot = el("tfoot"); tfoot.appendChild(foot); table.appendChild(tfoot);
    const wrap = el("div", "bk-table-wrap"); wrap.appendChild(table);
    section.appendChild(wrap);
    daysBox.appendChild(section);
  });
})();
