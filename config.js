// ---- Settings shared by every page: edit these to match your business ----
const CONFIG = {
  email: "alfonshumegunnartz@gmail.com",   // where booking requests are sent
  phone: "+46 73 917 45 47",
  services: {
    // New Year's Eve only
    tea:  { name: "Afternoon tea with home-made cakes", times: ["14:00", "15:30"], days: ["2026-12-31"] },
    tour: { name: "Tour of Styrsö with hot glögg",      times: ["11:00", "13:00"], days: ["2026-12-31"] },
    skating: { name: "Ice skating on the lake",         times: ["10:00", "15:00"], days: ["2026-12-31"] },
    galtero: {
      name: "Nature walk on Galterö, Brännö", times: ["09:00", "10:00"], ferry: true,
      addCity: true,        // can add the afternoon city trip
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
      name: "Nature walk and sauna on Vrångö", times: ["09:00", "10:00"], ferry: true,
      addCity: true,        // can add the afternoon city trip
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
    city: {
      name: "City trip: Röda Sten, Lindholmen, skatepark and Karlatornet at dusk", times: ["13:00"],
      days: ["2027-01-01"], // New Year's Day only
      travelPerPerson: 76,  // two adult Västtrafik tickets: there and back
      // Shown on the card only (not chosen in the booking form)
      prices: [
        {
          title: "Ferries and tram (Västtrafik, zone A)", per: "per journey",
          note: "A single ticket lasts 90 minutes and covers the island ferry, the tram and the Älvsnabben river ferry from Klippan; with the walk at Röda Sten, plan on one ticket there and one back each. The short river ferry from Lindholmspiren to Stenpiren (line 286) is free. Prices from vasttrafik.se. Boats and trams run a holiday timetable on New Year's Day.",
          options: [
            { label: "Adult ticket", price: 38 },
            { label: "Youth ticket", price: 29 },
          ],
        },
        {
          title: "Karlatornet viewing deck (Gothenburg View, floor 69)", per: "",
          note: "Ticket prices change with the day and time and are shown when you book at gothenburgview.se. Its usual Friday hours are 10:00 to 23:00 and New Year's Day isn't listed as a change, but we'll check the booking calendar.",
          options: [{ label: "Entry ticket", priceText: "shown when booking" }],
        },
        {
          title: "Food and sights", per: "",
          note: "Have lunch before we go, or on the island walk in the morning. Lindholmen Street Food Market opens on Saturdays only, so it's closed on New Year's Day (a Friday); the café at Gothenburg View is usually open 10:00 to 16:00 and its bar until 23:00. The skatepark is outdoors and free.",
          options: [
            { label: "Street food market", priceText: "closed on New Year's Day" },
            { label: "Skateboarding park", priceText: "free" },
            { label: "Röda Sten walk and graffiti walls", priceText: "free" },
            { label: "Röda Sten art gallery", priceText: "closed on New Year's Day" },
          ],
        },
      ],
    },
  },
  // The only days you can book (value = year-month-day)
  days: [
    { value: "2026-12-31", label: "New Year's Eve, Thursday 31 December", eve: true },
    { value: "2027-01-01", label: "New Year's Day, Friday 1 January" },
  ],
};
// ----------------------------------------------------------------------
