# Pallets O' Plenty

A static concept/spec storefront website for **Pallets O' Plenty**, a local liquidation shop inside the old church in **Emmetsburg, Iowa**, offering returned, open-box, and overstock merchandise sold mostly by the piece alongside local Facebook auctions.

**Live Demo:** https://onetko11-beep.github.io/pallets-o-plenty/

> **Concept Preview Notice:** This site uses sample inventory, estimated prices, stand-in photos, and intentional placeholders for store details so nothing is assumed. See [Before Going Live](#before-going-live) for everything to swap out.

## Features

- **Filterable Inventory ("This Week's Finds"):** Filter sample items by category (`All Finds`, `Home & Kitchen`, `Tools & Hardware`, `Electronics`, `Outdoor & Patio`, `Bigger Lots`), condition (`New Overstock`, `Open Box`, `Returns (As-Is)`), keyword search, and sort order (`Featured`, `Just Posted`, `Price: Low to High`, `Biggest % Savings`).
- **Item Details Modal:** View item photos, condition notes, snapshot specs, estimated retail savings, and a quick toggle to save to the Watchlist.
- **Persistent Watchlist Drawer:** Slide-over drawer backed by `localStorage` that totals estimated retail value, potential savings, and sample total, with a one-click copy button formatted for pasting into a Facebook message.
- **Facebook Auctions Walkthrough:** Step-by-step overview explaining how neighbors browse, comment bids, and pick up locally in Emmetsburg.
- **Condition Guide & FAQ:** Clear explanations of the three condition tags plus accessible `<details>` accordions answering common questions.
- **Demo Alert & Inquiry Forms:** Client-side validated forms for drop alerts (saved locally in `localStorage`) and quick inquiries, with inline feedback and toast notifications.
- **Visit Us Section:** Emmetsburg pickup details table with placeholders, a stylized old-church SVG location card, and a copy-location button.
- **Responsive & Accessible:** Mobile navigation menu, skip link, ARIA labels/live regions, Escape-key dismissal for modals/drawers, and responsive grid layouts.

## Project Structure

```text
pallets-o-plenty/
├── index.html                    # Page markup, sections, modal, and watchlist drawer
├── styles.css                    # Brand palette, layout, components, and responsive styles
├── script.js                     # Sample inventory data, filters, modal/drawer, and demo forms
├── images/
│   ├── palletsoplentybrand.jpg   # Store logo (#212121 background matched to header/footer)
│   ├── hero-warehouse.jpg        # Hero image (stand-in photo)
│   ├── store-bins.jpg            # Facebook auctions / crates image (stand-in photo)
│   ├── cat-home.jpg              # Home & Kitchen image (stand-in photo)
│   ├── cat-tools.jpg             # Tools & Hardware image (stand-in photo)
│   ├── cat-electronics.jpg       # Electronics image (stand-in photo)
│   └── cat-outdoor.jpg           # Outdoor & Patio image (stand-in photo)
└── README.md
```

## Tech Stack

- **HTML5**, **CSS3** (custom properties, Grid, Flexbox), and **vanilla JavaScript** — no build step, bundler, or runtime dependencies.
- **Google Fonts:** `Bricolage Grotesque`, `Inter`, and `IBM Plex Mono`.
- **Browser Storage:** `localStorage` keys `pop_emmetsburg_watchlist_v1` and `pop_emmetsburg_alerts_v1` for demo persistence.
- **Brand Palette:** Charcoal `#212121` and Forest Green `#21582D` (sampled from `images/palletsoplentybrand.jpg`), paired with warm pallet/kraft neutrals (`#F6F4EF`, `#9C6F38`).

## Running Locally

Open `index.html` directly in a browser, or serve the folder locally:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```

Then visit `http://localhost:8000` (or the port printed by `serve`).

## Before Going Live

- [ ] Replace `ITEMS_DATA` in [script.js](script.js) with real inventory, pricing, quantities, and notes.
- [ ] Swap stand-in photos in `images/` with real photos from inside the old church (keep `palletsoplentybrand.jpg` matched to `#212121` for seamless header/footer blending).
- [ ] Fill in the exact street address, pickup hours, accepted payment methods, phone/email, and Facebook page URL in [index.html](index.html) and update `STORE_LOCATION` in [script.js](script.js).
- [ ] Replace the `#fbPlaceholderBtn` demo button in [index.html](index.html) with a direct link to the Pallets O' Plenty Facebook page.
- [ ] Swap the stylized SVG map card in the **Visit Us** section for an embedded Google Map if desired.
- [ ] Confirm and update condition, testing, and return policy notes in the Condition Guide and FAQ.
- [ ] Connect `#alertsForm` and `#inquiryForm` to a real backend/email/SMS service (or point users straight to Facebook Messenger).
- [ ] Remove the concept/spec preview labels and footer note once live.
