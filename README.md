# LocalX - ROADMAP

**Owner:** Dev.811 (Ahmed Hassan). **Updated:** 1 Jan 2027.

## What it is
People share experiences of places they visited so others can find those places easily. Like Google Reviews, but a dedicated site. Not for hosting or booking. Running cost must stay close to zero.

## Design
- **Place** has many **experiences**. Same name + area (ignoring case and spacing) = same place.
- Ratings are calculated from experiences, never stored.
- "Top rated" pulls places with few reviews towards 3.5, so one 5-star review cannot win.
- All user text goes through `esc()` before it reaches the page.
- All server calls live in one `DATA LAYER` block in `index.html`. The server address is `API_URL`.

## Backend (decided 1 Jan 2027)
LocalX has its **own** Worker, like Scholartunities, not a route in `dev811-api`.
- Worker `localx-api`, D1 `localx-db`, binding `DB`. Plain JS, no secrets.
- **Deploys from GitHub** (`Ahmed-Hassan-811/localx-api`, branch `main`, `npx wrangler deploy`), unlike Scholartunities. Settings live in `wrangler.toml`, which needs the real D1 `database_id`. Do not edit code in the dashboard: the next push overwrites it.
- Expected address: `https://localx-api.dev811.workers.dev`
- Repo files: `worker.js`, `wrangler.toml`, `schema.sql`, `README.md`. The site is a separate repo.
- Each browser has a random key (`X-Device-Key`) that lets it delete its own posts. Only a hash is stored. Sign-in replaces this in step 3.
- `/data` reads one row (a version number) per visit and re-reads everything only after a change.
- Limits: 30 posts a day per address, 500 a day in total. `/data` sends the newest 2,000 experiences; switch to paging before that.
- CORS is open (`*`) until sign-in, then limited to the site's address.

## Proposed for later steps (not yet confirmed by Ahmed)
Cloudflare static assets for hosting, R2 for photos, Google sign-in, MapLibre + OpenFreeMap, Groq or Workers AI.

## Steps
| # | Step | State |
|---|---|---|
| 1 | Front end rebuilt around places and experiences; bugs fixed | Built, 18 browser checks passed; awaiting Ahmed's own test |
| 2 | Shared database: Worker + D1, read, post and delete own. Samples and the sample map removed | Built; local tests pass (30 backend, 15 browser). Backend live 1 Jan 2027 (`/health` ok, version 0.2.0). Awaiting Ahmed's two-browser test |
| 3 | Google sign-in; own posts tied to an account | |
| 4 | Turnstile, report button, review queue, privacy and terms | Must be done before public launch |
| 5 | Photo upload, compressed in the browser, stored in R2 | |
| 6 | Real map: drop a pin when posting, "near me" | |
| 7 | Google-indexable place pages and link previews | |
| 8 | Helpful votes, follows, collections, AI help | |

## Before launch
- Pick one city and collect 30-50 real experiences.