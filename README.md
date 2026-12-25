# Kasua

Market food, checked by hand. Coming soon to Abuja.

This folder holds the website and the demo app. No build step, nothing to install.

## Run it on your computer

    node serve.js

Then open http://localhost:5173

## What is where

    index.html, market.html, weekly.html,
    guarantee.html, vendors.html, contact.html   the website
    app.html                                      the demo app (buyer, seller, admin)
    assets/home.css, assets/home.js               website look and behaviour
    assets/tokens.css, app.css, luxe.css          app look (luxe.css is the gold and green layer)
    assets/app.js                                 app behaviour
    assets/app.data.js                            products, prices, dinner ideas, demo data
    assets/i18n.js                                the four languages
    assets/brand/                                 tomato and suspect pictures, tab icon
    _old-site/                                    the site as it was before 25 December 2026

## Before launch

- Put real prices in assets/app.data.js. The website market list and the app both read from it.
- Products marked soon:true show a "Photo coming" tile. Add a real photo to assets/images,
  replace soon:true and glyph with img:'your-photo.jpg', and the tile becomes the photo.
- The Igbo, Hausa and Yoruba words need a native speaker to check them. Newer lines are English only.
- Payments, orders and tracking are a demo. Nothing is charged and nothing is sent.
