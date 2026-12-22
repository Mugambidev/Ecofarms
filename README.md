# EcoFarms Meru

A website for a planned coffee farm in Nkubu, Meru County, Kenya. The farm isn't open yet, so the site runs as a preview: visitors can fill a basket or plan a tour, but nothing is sent.

Live preview: https://ecofarms.vercel.app

## What it does

- **Coffee:** fill a basket, choose a monthly order, and send it to the farm on WhatsApp.
- **Visit:** choose a tour, date, time and group size, see the total, and book on WhatsApp.
- **Learn:** farmer training, school visits and community sessions.
- **Contact:** ask a question on WhatsApp.

It uses plain HTML, CSS and JavaScript, with no build step and no database. The basket is kept in the visitor's browser.

## Opening the farm

Contact details, hours, prices, tours and courses are in [`js/config.js`](js/config.js).

1. Add the farm's WhatsApp number, and a phone number, email and map link if you have them.
2. Check every price, time and description, including the text in the HTML pages.
3. Change `open: false` to `open: true`.

The preview notice then disappears, and orders and bookings open in WhatsApp. The farm agrees payment with each customer in the chat.

Before opening, also replace the sample photos with photos of the farm, and update the About page, which describes the farm as planned.

## Run it locally

Open `index.html` in a browser.
