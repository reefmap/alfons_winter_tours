// ---- Wish list: edit this file, then republish ---------------------------
//
// Two kinds of wish:
//   gifts  = small things. Someone gives the whole item (pays its price).
//            Set given: true once someone has taken it.
//   laptop = the big wish. People chip in any of the amounts below.
//            Update raised by hand when money arrives.
// Prices were checked in Swedish shops on 29 Nov 2026.

const WISHLIST = {
  title: "Wish list",
  intro: "Give one of the small gifts, or chip in towards the gaming laptop. Every contribution helps!",

  // Bank details for gifts and contributions. Leave empty until you add your real details:
  // the page then says "coming soon" instead of showing an account number.
  bank: {
    name: "",          // account holder, e.g. "Anna Svensson"
    bank: "",          // e.g. "Swedbank"
    clearing: "",      // clearing number, e.g. "8327-9"
    account: "",       // account number
  },

  // Small gifts: one person gives the whole thing at this price
  gifts: [
    { name: "Wool socks", icon: "🧦", price: 150, given: false,
      note: "Merino socks 99–149 kr (Lindex, Naturkompaniet)." },
    { name: "Pyjamas", icon: "🛌", price: 300, given: false,
      note: "Lindex 229 kr, KappAhl 279–499 kr." },
    { name: "Liseberg annual pass", icon: "🎢", price: 400, given: false,
      note: "Liseberg Pass (entry) 395 kr. With unlimited rides (Gold Pass) 2,595 kr." },
    { name: "Pocket knife", icon: "🧰", price: 450, given: false,
      note: "Victorinox Spartan 343–459 kr." },
    { name: "EarPods / headphones", icon: "🎧", price: 500, given: false,
      note: "Apple EarPods 229–269 kr, JBL wireless in-ear about 490 kr." },
    { name: "Xbox One controller", icon: "🎮", price: 600, given: false,
      note: "Official controller 549–699 kr (Power, Webhallen)." },
    { name: "Spotify Premium (1 year)", icon: "🎵", price: 1800, given: false,
      note: "149 kr a month. Six months would be about 900 kr." },
  ],

  // The big wish: people chip in towards it
  laptop: {
    name: "Gaming laptop", icon: "💻", goal: 7500, raised: 0,
    note: "About 7,500 kr, for a good used gaming laptop or a budget new one.",
    amounts: [50, 100, 250, 500],   // amounts people can choose
  },
};
