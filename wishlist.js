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

  const dialog = document.getElementById("wl-dialog");
  const chooseBox = document.getElementById("wl-d-choose");
  const amountsBox = document.getElementById("wl-d-amounts");
  const sendStep = document.getElementById("wl-d-send");
  const bankBox = document.getElementById("wl-d-bank");
  const hasBank = Boolean(W.bank.account && W.bank.clearing && W.bank.name);
  const pledgeBox = document.getElementById("wl-d-pledge");
  const pledgeName = document.getElementById("wl-d-name");
  const pledgeError = document.getElementById("wl-d-pledge-error");
  let pledgeAmount = 0;
  let pledgeFor = "";

  // "Tell us" sends an email with the name and amount, so it can be added to the pledge list
  document.getElementById("wl-d-pledge-send").addEventListener("click", () => {
    const name = pledgeName.value.trim();
    pledgeError.textContent = "";
    if (!name) { pledgeError.textContent = "Please add your name."; pledgeName.focus(); return; }
    const subject = `Pledge: ${name}, ${kr(pledgeAmount)} for the ${pledgeFor.toLowerCase()}`;
    const body = [
      "Hello,",
      "",
      `I'd like to chip in ${kr(pledgeAmount)} towards the ${pledgeFor.toLowerCase()}.`,
      "",
      `Name: ${name}`,
      "",
      "Thank you!",
    ].join("\n");
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // ---- The laptop: chip in any amount ----
  const L = W.laptop;
  const pledges = (L.pledges || []).filter((p) => p && p.name && p.amount > 0);
  const paid = pledges.filter((p) => p.paid).reduce((t, p) => t + p.amount, 0);
  const promised = pledges.filter((p) => !p.paid).reduce((t, p) => t + p.amount, 0);
  const raised = Math.max(0, (L.raised || 0) + paid);
  const pct = L.goal > 0 ? Math.min(100, Math.round((raised / L.goal) * 100)) : 0;
  const funded = L.goal > 0 && raised >= L.goal;

  const lap = el("article", "wl-card wl-feature" + (funded ? " wl-done" : ""));
  const lapHead = el("div", "wl-feature-head");
  lapHead.appendChild(el("div", "wl-icon", L.icon || "💻"));
  const lapText = el("div");
  lapText.appendChild(el("h3", null, L.name));
  if (L.note) lapText.appendChild(el("p", "wl-price", L.note));
  lapHead.appendChild(lapText);
  lap.appendChild(lapHead);

  const bar = el("div", "wl-bar");
  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", String(L.goal));
  bar.setAttribute("aria-valuenow", String(Math.min(raised, L.goal)));
  bar.setAttribute("aria-label", `${L.name}: ${kr(raised)} of ${kr(L.goal)} raised`);
  const fill = el("div", "wl-fill");
  fill.style.width = pct + "%";
  bar.appendChild(fill);
  lap.appendChild(bar);
  lap.appendChild(el("p", "wl-raised", funded ? `Fully funded! ${kr(raised)} raised` : `${kr(raised)} of ${kr(L.goal)} raised`));

  // Who has said they'll chip in
  if (pledges.length) {
    const box = el("div", "wl-pledges");
    box.appendChild(el("p", "wl-pledges-title",
      promised ? `Promised so far (${kr(promised)} still to come)` : "Thank you to"));
    const ul = el("ul", "wl-pledge-list");
    pledges.forEach((p) => {
      const li = el("li", p.paid ? "wl-paid" : null);
      li.appendChild(el("span", null, p.name));
      li.appendChild(el("strong", null, kr(p.amount) + (p.paid ? " ✓ paid" : " promised")));
      ul.appendChild(li);
    });
    box.appendChild(ul);
    lap.appendChild(box);
  }

  const lapBtn = el("button", "button", funded ? "Fully funded" : "Chip in");
  lapBtn.type = "button";
  lapBtn.disabled = funded;
  lapBtn.addEventListener("click", () => openDialog({ name: L.name, icon: L.icon, amounts: L.amounts }));
  lap.appendChild(lapBtn);
  document.getElementById("wl-laptop").appendChild(lap);

  // ---- Small gifts: give the whole thing ----
  const grid = document.getElementById("wl-grid");
  W.gifts.forEach((g) => {
    const card = el("article", "wl-card" + (g.given ? " wl-done" : ""));
    card.appendChild(el("div", "wl-icon", g.icon || "🎁"));
    card.appendChild(el("h3", null, g.name));
    card.appendChild(el("p", "wl-gift-price", kr(g.price)));
    if (g.note) card.appendChild(el("p", "wl-price", g.note));
    const btn = el("button", "button", g.given ? "Already given" : "Give this");
    btn.type = "button";
    btn.disabled = Boolean(g.given);
    btn.addEventListener("click", () => openDialog({ name: g.name, icon: g.icon, fixed: g.price }));
    card.appendChild(btn);
    grid.appendChild(card);
  });

  // ---- Dialog ----
  function openDialog(w) {
    document.getElementById("wl-d-icon").textContent = w.icon || "🎁";
    document.getElementById("wl-d-title").textContent = w.name;
    amountsBox.innerHTML = "";
    pledgeError.textContent = "";
    pledgeFor = w.name;
    if (w.fixed) {
      chooseBox.hidden = true;
      pledgeBox.hidden = true;
      sendStep.textContent = "Send it by bank transfer";
      showBank(w, w.fixed);
    } else {
      chooseBox.hidden = false;
      pledgeBox.hidden = false;
      sendStep.textContent = "3. Send it by bank transfer";
      w.amounts.forEach((a, i) => {
        const b = el("button", "amount" + (i === 1 ? " active" : ""), kr(a));
        b.type = "button";
        b.addEventListener("click", () => {
          amountsBox.querySelectorAll(".amount").forEach((x) => x.classList.toggle("active", x === b));
          showBank(w, a);
        });
        amountsBox.appendChild(b);
      });
      showBank(w, w.amounts[1] ?? w.amounts[0]);
    }
    dialog.showModal();
  }

  function row(label, value) {
    const p = el("p", "wl-bank-row");
    p.appendChild(el("span", "wl-bank-label", label));
    p.appendChild(el("strong", null, value));
    return p;
  }

  function showBank(w, amount) {
    pledgeAmount = amount;
    document.getElementById("wl-d-pledge-amount").textContent = kr(amount);
    bankBox.innerHTML = "";
    if (!hasBank) {
      bankBox.appendChild(el("p", "wl-coming", `Bank details coming soon. ${kr(amount)} for ${w.name}.`));
      return;
    }
    bankBox.appendChild(row("Amount", kr(amount)));
    bankBox.appendChild(row("To", W.bank.name));
    if (W.bank.bank) bankBox.appendChild(row("Bank", W.bank.bank));
    bankBox.appendChild(row("Clearing number", W.bank.clearing));
    bankBox.appendChild(row("Account number", W.bank.account));
    bankBox.appendChild(row("Reference", w.name));
    bankBox.appendChild(el("p", "small", "Please use the reference so we know what your gift is for. Thank you!"));
  }
})();
