// ---- Settings shared by every page: edit these to match your business ----
const CONFIG = {
  email: "alfonshumegunnartz@gmail.com",   // where booking requests are sent
  phone: "+46 73 917 45 47",
  services: {
    // New Year's Eve only, in the order of the day. Book them one by one, or "nye" for all four.
    nye: {
      name: "The whole of New Year's Eve: skating, the glögg tour, afternoon tea and the fireworks",
      times: ["10:00"], days: ["2026-12-31"], ferry: true, shoes: true,
      travelPerPerson: 76,  // ferry and tram to the fireworks: there and back
    },
    skating: { name: "Ice skating on the lake", times: ["10:00"], days: ["2026-12-31"], shoes: true },
    tour: { name: "Tour of Styrsö with hot glögg", times: ["11:15"], days: ["2026-12-31"] },
    tea:  { name: "Afternoon tea with home-made cakes", times: ["14:00"], days: ["2026-12-31"] },
    fireworks: {
      name: "New Year's fireworks over the river in Gothenburg", times: ["15:45"], ferry: true,
      days: ["2026-12-31"], // New Year's Eve only
      travelPerPerson: 76,  // two adult Västtrafik tickets: there and back
      // Shown on the card only (not chosen in the booking form)
      prices: [
        {
          title: "Ferry and tram (Västtrafik, zone A)", per: "per journey",
          note: "One ticket there and one back each: the island ferry to Saltholmen, then the tram into town. A single ticket lasts 90 minutes. Prices from vasttrafik.se. Boats and trams run a holiday timetable on New Year's Eve, so we'll check the times nearer the day.",
          options: [
            { label: "Adult ticket", price: 38 },
            { label: "Youth ticket", price: 29 },
          ],
        },
        {
          title: "GP's New Year's fireworks", per: "",
          note: "Göteborgs-Posten's public display over Göta älv starts at 17:00 and is free to watch.",
          options: [{ label: "Watching the fireworks", priceText: "free" }],
        },
      ],
    },
    galtero: {
      name: "Nature walk on Galterö, Brännö", times: ["10:00", "12:00"], ferry: true,
      days: ["2027-01-01"], // New Year's Day only
      travelPerPerson: 76,  // two adult Västtrafik tickets: there and back
      prices: [
        {
          title: "Island ferry (Västtrafik, zone A)", per: "per journey",
          note: "One ticket there and one back each. Prices from vasttrafik.se. Boats run a holiday timetable on New Year's Day.",
          options: [
            { label: "Adult ticket", price: 38 },
            { label: "Youth ticket", price: 29 },
          ],
        },
      ],
      lunch: {
        title: "Lunch at Brännö Värdshus", per: "per person",
        note: "From the restaurant's menu (September 2026). Brännö Värdshus hasn't published opening hours after 13 December, so it may be closed on New Year's Day. We'll check, and if it's closed, bring a packed lunch.",
        options: [
          { label: "Bring your own packed lunch", price: 0 },
          { label: "Vegetarian lasagne", price: 189 },
          { label: "Wallenbergare (Swedish veal patty)", price: 235 },
          { label: "Fish and chips", price: 255 },
          { label: "Brännö burger", price: 255 },
          { label: "Fish and shellfish soup", price: 275 },
        ],
      },
    },
    vrango: {
      name: "Nature walk and sauna on Vrångö", times: ["10:00", "12:00"], ferry: true,
      days: ["2027-01-01"], // New Year's Day only
      travelPerPerson: 76,  // two adult Västtrafik tickets: there and back
      prices: [
        {
          title: "Island ferry (Västtrafik, zone A)", per: "per journey",
          note: "One ticket there and one back each. Prices from vasttrafik.se. Boats run a holiday timetable on New Year's Day.",
          options: [
            { label: "Adult ticket", price: 38 },
            { label: "Youth ticket", price: 29 },
          ],
        },
      ],
      lunch: {
        title: "Lunch on Vrångö", per: "per person",
        note: "Bring a packed lunch: the harbour restaurant (Hamnkrogen Lotsen) is closed from 20 December to late February, and no other place on Vrångö has said it's open on New Year's Day.",
        options: [
          { label: "Bring your own packed lunch", price: 0 },
        ],
      },
      sauna: {
        title: "Kajkanten sauna raft: wood-fired sauna and hot tub", per: "for the whole raft",
        note: "For 2 to 15 people, shared by your group. Prices from Kajkanten's website. On New Year's Day Kajkanten opens the raft to its overnight guests from 09:00 to 12:00; we'll ask whether we can book a slot, so the sauna isn't confirmed until we reply.",
        options: [
          { label: "No sauna", price: 0 },
          { label: "Morning, 09:00 to 12:00", price: 2500 },
          { label: "Afternoon, 13:00 to 17:00", price: 3500 },
          { label: "Evening, 18:00 to 23:00", price: 4250 },
        ],
      },
    },
  },
  // The only days you can book (value = year-month-day)
  days: [
    { value: "2026-12-31", label: "New Year's Eve, Thursday 31 December", eve: true },
    { value: "2027-01-01", label: "New Year's Day, Friday 1 January" },
  ],
};
// ----------------------------------------------------------------------
