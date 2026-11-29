// ---- Wish list: edit this file, then republish ---------------------------
//
// goal   = the target amount in kronor (rough estimates: please check them)
// raised = how much has come in so far. Update this by hand when money arrives.

const WISHLIST = {
  title: "Wish list",
  intro: "Pick something from the list and chip in with any of the amounts. Every contribution helps!",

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

  items: [
    { name: "Xbox One controller",           icon: "🎮", goal: 600,   raised: 0 },
    { name: "EarPods / headphones",          icon: "🎧", goal: 400,   raised: 0 },
    { name: "Spotify Premium (1 year)",      icon: "🎵", goal: 1700,  raised: 0 },
    { name: "Pyjamas",                       icon: "🛌", goal: 300,   raised: 0 },
    { name: "Liseberg annual pass",          icon: "🎢", goal: 1200,  raised: 0 },
    { name: "Steam Deck LCD 64 GB",          icon: "🕹️", goal: 3500,  raised: 0 },
    { name: "Nintendo Switch",               icon: "🎮", goal: 3500,  raised: 0 },
    { name: "Walkie-talkies",                icon: "📻", goal: 400,   raised: 0 },
    { name: "Pocket knife",                  icon: "🧰", goal: 300,   raised: 0 },
    { name: "Wool socks",                    icon: "🧦", goal: 200,   raised: 0 },
    { name: "Gaming laptop",                 icon: "💻", goal: 10000, raised: 0,
      note: "Any one of these models (Ryzen versions where noted):",
      options: [
        "Lenovo Legion 5 15ACH6",
        "HP Pavilion Gaming 15",
        "ASUS TUF Gaming A15 FA506ICB",
        "Acer Nitro 5 AN515 (Ryzen)",
        "Lenovo IdeaPad Gaming 3 15ACH6",
        "HP Victus 15 (Ryzen)",
        "ASUS ROG Strix G15 (Ryzen)",
      ] },
  ],
};
