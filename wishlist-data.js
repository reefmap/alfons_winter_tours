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

  // price = a short note on what it costs (prices checked in Swedish shops, 29 Nov 2026)
  items: [
    { name: "Xbox One controller", icon: "🎮", goal: 600, raised: 0,
      price: "About 600 kr. Official controller 549–699 kr (Power, Webhallen); special editions 899–999 kr; basic wired ones from about 200 kr." },
    { name: "EarPods / headphones", icon: "🎧", goal: 500, raised: 0,
      price: "About 500 kr. Apple EarPods 229–269 kr, JBL wireless in-ear about 490 kr, AirPods 4 about 1,340–1,550 kr." },
    { name: "Spotify Premium (1 year)", icon: "🎵", goal: 1800, raised: 0,
      price: "About 1,800 kr: Premium Individual is 149 kr a month (Student 70 kr a month)." },
    { name: "Pyjamas", icon: "🛌", goal: 300, raised: 0,
      price: "About 300 kr. Lindex 229 kr, KappAhl 279–499 kr." },
    { name: "Liseberg annual pass", icon: "🎢", goal: 400, raised: 0,
      price: "About 400 kr for the Liseberg Pass (entry). The Gold Pass with unlimited rides is 2,595 kr." },
    { name: "Steam Deck LCD 64 GB", icon: "🕹️", goal: 4000, raised: 0,
      price: "About 4,000 kr. No longer sold new; used ones go for 3,700–4,500 kr (Blocket, Tradera)." },
    { name: "Nintendo Switch", icon: "🎮", goal: 4000, raised: 0,
      price: "About 4,000 kr. Switch Lite 2,699 kr, Switch 3,490–3,995 kr, Switch OLED 3,989–4,190 kr, Switch 2 from 5,790 kr." },
    { name: "Pocket knife", icon: "🧰", goal: 450, raised: 0,
      price: "About 450 kr for a Victorinox Spartan (343–459 kr). Opinel No.8 239–289 kr, Victorinox Huntsman 779 kr." },
    { name: "Wool socks", icon: "🧦", goal: 150, raised: 0,
      price: "About 150 kr a pair. Merino socks 99–149 kr (Lindex, Naturkompaniet), Woolpower 2-pack 299 kr." },
    { name: "Gaming laptop", icon: "💻", goal: 7500, raised: 0,
      price: "About 7,500 kr, for a good used gaming laptop or a budget new one." },
  ],
};
