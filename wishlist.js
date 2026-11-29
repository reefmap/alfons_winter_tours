// Builds the wish list page from wishlist-data.js
(function () {
  const W = WISHLIST;
  const kr = (n) => n.toLocaleString("sv-SE") + " kr";
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  document.getElementById("wl-title").textContent = W.title;
  document.getElementById("wl-intro").textContent = W.intro;

  const grid = document.getElementById("wl-grid");
  const dialog = document.getElementById("wl-dialog");
  const amountsBox = document.getElementById("wl-d-amounts");
  const bankBox = document.getElementById("wl-d-bank");
  const hasBank = Boolean(W.bank.account && W.bank.clearing && W.bank.name);

  W.items.forEach((item) => {
    const raised = Math.max(0, item.raised || 0);
    const pct = item.goal > 0 ? Math.min(100, Math.round((raised / item.goal) * 100)) : 0;
    const done = item.goal > 0 && raised >= item.goal;

    const card = el("article", "wl-card" + (done ? " wl-done" : ""));
    card.appendChild(el("div", "wl-icon", item.icon || "🎁"));
    card.appendChild(el("h3", null, item.name));
    if (item.price) card.appendChild(el("p", "wl-price", item.price));

    if (item.options) {
      if (item.note) card.appendChild(el("p", "wl-note", item.note));
      const ul = el("ul", "wl-options");
      item.options.forEach((o) => ul.appendChild(el("li", null, o)));
      card.appendChild(ul);
    }

    const bar = el("div", "wl-bar");
    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", String(item.goal));
    bar.setAttribute("aria-valuenow", String(Math.min(raised, item.goal)));
    bar.setAttribute("aria-label", `${item.name}: ${kr(raised)} of ${kr(item.goal)} raised`);
    const fill = el("div", "wl-fill");
    fill.style.width = pct + "%";
    bar.appendChild(fill);
    card.appendChild(bar);
    card.appendChild(el("p", "wl-raised", done ? `Fully funded! ${kr(raised)} raised` : `${kr(raised)} of ${kr(item.goal)} raised`));

    const btn = el("button", "button", done ? "Fully funded" : "Chip in");
    btn.type = "button";
    btn.disabled = done;
    btn.addEventListener("click", () => openDialog(item));
    card.appendChild(btn);
    grid.appendChild(card);
  });

  function openDialog(item) {
    document.getElementById("wl-d-icon").textContent = item.icon || "🎁";
    document.getElementById("wl-d-title").textContent = item.name;
    amountsBox.innerHTML = "";
    W.amounts.forEach((a, i) => {
      const b = el("button", "amount" + (i === 1 ? " active" : ""), kr(a));
      b.type = "button";
      b.addEventListener("click", () => {
        amountsBox.querySelectorAll(".amount").forEach((x) => x.classList.toggle("active", x === b));
        showBank(item, a);
      });
      amountsBox.appendChild(b);
    });
    showBank(item, W.amounts[1] ?? W.amounts[0]);
    dialog.showModal();
  }

  function row(label, value) {
    const p = el("p", "wl-bank-row");
    p.appendChild(el("span", "wl-bank-label", label));
    p.appendChild(el("strong", null, value));
    return p;
  }

  function showBank(item, amount) {
    bankBox.innerHTML = "";
    if (!hasBank) {
      bankBox.appendChild(el("p", "wl-coming", `Bank details coming soon. You chose ${kr(amount)} for ${item.name}.`));
      return;
    }
    bankBox.appendChild(row("Amount", kr(amount)));
    bankBox.appendChild(row("To", W.bank.name));
    if (W.bank.bank) bankBox.appendChild(row("Bank", W.bank.bank));
    bankBox.appendChild(row("Clearing number", W.bank.clearing));
    bankBox.appendChild(row("Account number", W.bank.account));
    bankBox.appendChild(row("Reference", item.name));
    bankBox.appendChild(el("p", "small", "Please use the reference so we know what your gift is for. Thank you!"));
  }
})();
