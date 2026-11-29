// ---- Wish list: edit this file, then republish ---------------------------
//
// goal   = the target amount in kronor (rough estimates: please check them)
// raised = how much has come in so far. Update this by hand when money arrives.

const WISHLIST = {
  title: "Wish list",
  intro: "This year's wish is a gaming laptop. Chip in with any of the amounts. Every contribution helps!",

  // Amounts people can choose for any item (kr)
  amounts: [50, 100, 250, 500],

  // Bank details for contributions. Leave empty until you add your real details:
  // the page then says "coming soon" instead of showing an account number.
  bank: {
    name: "",          // account holder, e.g. "Anna Svensson"
    bank: "",          // e.g. "Swedbank"
    clearing: "",      // clearing number, e.g. "8327-9"
    account: "",       // account number
  },

  // price = a short note on what it costs (prices checked in Swedish shops, 29 Nov 2026)
  items: [
    { name: "Gaming laptop", icon: "💻", goal: 7500, raised: 0,
      price: "About 7,500 kr, for a good used gaming laptop or a budget new one." },
  ],
};
