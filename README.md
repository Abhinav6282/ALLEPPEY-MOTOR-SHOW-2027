# Alleppey Motor Show 2027 — Drawing Competition Website

Redesigned static website for **Alleppey Motor Show 2027** and its official **Drawing Competition**, organised by the **Mechanical Engineering Association, CAPE College of Engineering, Alappuzha**.

Ready to upload directly to GitHub Pages (`abhinav6282/ALLEPPEY-MOTOR-SHOW-2027`).

## What Was Improved

- **Fixed the broken poster image** (`motor-show-poster.jpg` returned 404 on the old site) and added a full-screen lightbox viewer plus downloadable high-res `assets/poster.png`.
- **Cohesive visual design** matching the official poster palette — espresso-obsidian, metallic champagne gold, and classic cherry-red accents — paired with `Cinzel`, `Great Vibes`, `Plus Jakarta Sans`, and `JetBrains Mono`.
- **Added full Drawing Competition details**:
  - Live dual countdown timer (`Drawing Comp: 30 December 2026` & `Main Motor Show: 13 & 14 March 2027`)
  - Theme inspiration cards with custom hand-drawn automotive artwork
  - Competition details grid (date, timings, venue, A3 sheet, duration, allowed mediums, entry fee)
  - Interactive category switcher (`Junior`, `Senior`, `Open / College`) + *Provided vs What to Bring* checklist
  - Official rules & animated 100-point judging criteria breakdown
  - Awards podium & exhibition honors
  - Full event timeline from registration to the Alappuzha Beach motor show gallery
  - Main Motor Show spotlight with Google Maps directions link
  - Registration form with client-side validation and a printable **Digital Entry Pass** (with SVG barcode and `localStorage` save)
  - Expandable FAQ accordion & coordinator contact card

## Files

- `index.html` — Main semantic HTML page
- `styles.css` — Responsive Vanilla CSS design system + print stylesheet for the Entry Pass
- `script.js` — Interactive logic and centralized `EVENT_CONFIG`
- `motor-show-poster.jpg` — Optimized official poster (keeps legacy filename working)
- `assets/poster.png` — Original high-resolution official poster
- `assets/hero-bg.jpg`, `assets/sketch-studio.jpg`, `assets/theme-vintage.jpg`, `assets/theme-future.jpg`, `assets/theme-custom.jpg` — Optimized automotive visuals

## Customizing Final Details

Open `script.js` and edit the `EVENT_CONFIG` block at the very top to fill in:
- Exact campus hall (`compVenueNote`)
- Entry fee (`entryFee`)
- Final prize pool amounts (`prizeFirst`, `prizeSecond`, `prizeThird`)
- Coordinator names/phone numbers & email (`coordOne`, `coordTwo`, `contactEmail`)
- Optional Google Form URL (`externalRegistrationUrl`) — once set, an **"Open Official Google Form"** button automatically appears in the Registration section.
