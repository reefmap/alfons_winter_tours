# Styrsö Fika & Glögg

A one-page website for afternoon tea with home-made cakes and tours of Styrsö with hot glögg. It is plain HTML, CSS and JavaScript, with no build step, and is hosted on GitHub Pages.

## Before going live: things to change

All in `script.js`, at the top (`CONFIG`):

- `email`: the address booking requests are sent to
- `phone`: shown in the footer
- `price` and `times` for each service

The business name appears in `index.html` (search for "Styrsö Fika & Glögg").

## Swapping in real photos

The pictures in `images/` are illustrations. To use your own photos, put a photo in `images/` (for example `havsutsikt.jpg`) and change the file name where it is used:

- `index.html`: the hero background, service cards and gallery
- `script.js`: the map stops (`STOPS`)

Photos around 1600 pixels wide, saved as JPG, load quickly.

## How bookings work

GitHub Pages can't store data, so the booking form opens the guest's email app with a ready-written booking request addressed to you. You confirm by replying. Nothing is booked automatically.

## Preview locally

```
python -m http.server 8765
```

Then open http://localhost:8765.
