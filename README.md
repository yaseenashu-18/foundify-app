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

Best viewed at phone width; on desktop the app is centred in a ~400px phone frame. It is installable as a PWA (`manifest.webmanifest` + icons, standalone display) so it opens full-screen like a native app.

## Tests

```bash
node tests/run-tests.mjs
```

Covers search/filter logic, post and profile validation, price formatting, asset existence, and a DOM-stub smoke render of every screen.

## Tech

Vanilla HTML, CSS and JavaScript. No frameworks, no CDNs — it works offline once loaded. Photos are cropped from the original design references into `assets/`.

## Performance (app shell, no lag)

Built to feel like a professional app, not a big-text website: compact 14px base type (titles 20–22px, cards 13.5px), a true app shell where the header and bottom nav stay fixed inside the phone frame and only the content scrolls (momentum scrolling, no page bounce, safe-area insets), and a light frontend — lazy-loaded images with reserved aspect-ratio space (no layout shift), `content-visibility` on cards/sections so off-screen content is skipped, transform/opacity-only transitions, debounced search, in-place favourite/toggle updates that never lose scroll position, and `prefers-reduced-motion` support. No frameworks or CDNs, so first load is just HTML + CSS + JS + the first images.

## Scaling to 50k+ students (Phase 2 architecture)

**Honest status:** the current demo is static with sample data and `localStorage` — there is no backend yet. The patterns below are how the real app is designed to scale to 50k+ students; none of this exists in Phase 1.

- **University tenancy:** every record carries `university_id`; students only ever see their own campus. All queries, caches and search indexes are scoped by it.
- **API + Postgres:** stateless API behind a load balancer; Postgres with indexes on `(university_id, category, created_at)` for feeds, plus geo indexes for nearby items. Connection pooling (e.g. PgBouncer) so thousands of concurrent students don't exhaust connections.
- **Cursor pagination / infinite scroll:** feeds page by cursor (`created_at` + id), never `OFFSET`, so page 100 is as fast as page 1 and new posts don't shift results mid-scroll. The client renders only visible cards.
- **Images via CDN:** uploads go to object storage (S3-compatible) with signed upload URLs direct from the phone — the API never proxies photo bytes. A CDN serves resized WebP/AVIF variants (thumbnail/card/full), so a feed loads small images, not camera originals.
- **Redis cache:** hot feeds, category counts and session/rate-limit data cached per university with short TTLs; cache invalidated on new posts.
- **Search service:** Meilisearch/Typesense index (title, category, location, university) for instant typo-tolerant search instead of database `LIKE` scans.
- **Queues for slow work:** AI image matching, push notifications and email run on a job queue (e.g. BullMQ/SQS) with workers, so posting stays instant even when matching takes seconds.
- **Real-time chat:** WebSocket gateway with Redis pub/sub; messages persisted in Postgres, presence/typing ephemeral.
- **Rate limiting & abuse controls:** per-user and per-IP limits on posting, messaging and auth; verified university-email accounts, reporting and moderation queues.
- **Observability:** structured logs, error tracking and latency dashboards per university, so a slow campus feed is caught before students feel it.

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
