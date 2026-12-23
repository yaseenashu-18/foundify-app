# Foundify — Everything your campus needs

**Live demo:** _placeholder — link added after deployment_

Foundify is a campus-community app that brings five student essentials into one place:

- **Lost & Found** — report lost items, post found items, AI Match, and items handed over to campus security
- **Marketplace** — buy, sell and exchange pre-loved items within your campus
- **Rentals** — rent cameras, laptops, cycles and more from fellow students
- **Services** — tutoring, design, project help and other student-offered services
- **Giveaways** — give, take and reuse free items on campus

This repository contains the **Phase 1 demo**: a polished, mobile-first web app built from the original 20-screen design, with sample Parul University (Vadodara) data.

## Screens

Welcome → 4 onboarding screens → Select University → Continue with Google (demo) → Complete Profile → Location & Notification permissions → Home with 6 category feeds (All, Lost & Found, Marketplace, Rentals, Services, Giveaway), plus Search (categories + popular locations), Campus Map with item pins, AI Match with photo upload, Messages with chat threads, item detail, Post flow, My Reports, Profile and Notifications. No dead buttons — every tap does something.

Working demo interactions: navigation, search/filtering, favourites, map pins and zoom, AI Match upload with simulated match results and claim actions, posting an item (it appears in the feed and My Reports), messaging with simulated replies, and profile validation. Favourites, posts, profile, settings and chats persist in `localStorage`.

## Demo limits (honest)

Phase 1 is a **front-end demo with sample data**:

- Login is simulated — no real Google/university account is accessed
- Posts, chats and claims are stored only on your device (`localStorage`); there is no backend or other real users yet
- AI Match scores are simulated; there is no image-matching model yet
- The campus map is an illustrated demo map, not live GPS
- No payments — buying/renting is arranged by meeting on campus

## Run locally

No build step and no dependencies. Either open `index.html` in a browser, or serve the folder:

```bash
cd foundify-app
python3 -m http.server 8000
# open http://localhost:8000
```

Best viewed at phone width; on desktop the app is centred like a phone.

## Tests

```bash
node tests/run-tests.mjs
```

Covers search/filter logic, post and profile validation, price formatting, asset existence, and a DOM-stub smoke render of every screen.

## Tech

Vanilla HTML, CSS and JavaScript. No frameworks, no CDNs — it works offline once loaded. Photos are cropped from the original design references into `assets/`.

## Phase 2 roadmap (real app)

- Real university Google sign-in and verified student accounts
- Backend database for posts, reports and claims across real users
- Real-time chat and push notifications
- Real AI image matching for Lost & Found
- Live campus map with GPS
- Admin/security-desk dashboard, reporting and moderation
- More universities beyond Parul

## Design notes

Built to match the 20 reference screens (layout, heroes, cards, colours and copy), with the inconsistencies fixed: one bottom-nav style, one heart per card, consistent "Giveaway" naming, realistic sample data with Parul/Vadodara locations, and the missing core screens (detail, post, reports, profile, notifications, chat) added in the same design language. Full review: `FOUNDIFY_REVIEW.md`.
