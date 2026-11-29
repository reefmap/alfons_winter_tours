# Alfon's Winter Tours Ltd

A one-page website for afternoon tea with home-made cakes, tours of Styrsö with hot glögg and sausage grilling, ice skating on the lake, a trip to the New Year's Eve fireworks in Gothenburg, a nature walk on Galterö (Brännö) and a nature walk on Vrångö with lunch and Kajkanten's sauna raft. It is plain HTML, CSS and JavaScript, with no build step, and is hosted on GitHub Pages.

## Before going live: things to change

All in `config.js` (`CONFIG`), which every page uses:

- `email`: the address booking requests are sent to
- `phone`: shown in the footer
- `times` for each activity (the booking time slots)
- `days`: the only days people can book (now New Year's Eve and New Year's Day). Each activity has its own `days` list (tea, the glögg tour, skating and the fireworks: New Year's Eve; the Galterö and Vrångö walks: New Year's Day), and the booking form offers only that day's activities.
- `lunch` and `sauna` for the Galterö and Vrångö trips: the choices and prices shown on the cards and in the booking form (both walks are packed lunch only, since Brännö Värdshus and Hamnkrogen Lotsen have no published opening hours for New Year's Day; the sauna price is from Kajkanten's website, November 2026)

The business name appears in `index.html` and `wishlist.html` (search for "Alfon's Winter Tours Ltd").

## Swapping in real photos

The pictures in `images/` are illustrations. To use your own photos, put a photo in `images/` (for example `havsutsikt.jpg`) and change the file name where it is used:

- `index.html`: the hero background, activity cards and gallery
- `script.js`: the map stops (`STOPS`)

Photos around 1600 pixels wide, saved as JPG, load quickly.

## The route maps

Visitors choose a route above the map: the glögg tour (stops in `script.js`, path in `tour-path.js`) or the Galterö and Vrångö walks (`routes.js`). The map uses [Leaflet](https://leafletjs.com) with OpenStreetMap tiles, so it needs an internet connection (if it can't load, the stops are still listed under the map). The stops are in `script.js` (`STOPS`), each with a name, text, picture and latitude/longitude. To move a stop or add one, find the spot on openstreetmap.org, right-click and choose "Show address", and copy the two numbers.

## The wish list page

`wishlist.html` shows the wish list. Everything on it is set in `wishlist-data.js`:

- `laptop`: the big wish people chip in towards, with a `goal` and the `amounts` people can choose. When someone presses "Tell us", you get an email with their name and amount: add them to `pledges` (first name and amount) and set `paid: true` when the money arrives. The total raised is the paid pledges plus `raised` (money from elsewhere, such as the tour). Progress also shows in the "Laptop fund" section of the main page.
- `gifts`: small gifts that one person gives in full, each with a `price`. Set `given: true` once someone has taken it, so the button says "Already given".
- `bank`: your bank details. While these are empty the page says "Bank details coming soon".

## Who's booked

`bookings.html` (linked from the footer) lists confirmed bookings by day: who, what, how many, the estimated cost and whether it's paid. Add a line to `bookings-data.js` for each booking you confirm; the booking email gives you everything you need, including the estimated cost. The page is public, so use first names only.

## How bookings work

GitHub Pages can't store data, so the booking form opens the guest's email app with a ready-written booking request addressed to you. You confirm by replying. Nothing is booked automatically.

## Preview locally

```
python -m http.server 8765
```

Then open http://localhost:8765.
