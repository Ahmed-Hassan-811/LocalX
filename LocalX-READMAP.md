# LocalX - ROADMAP

**Owner:** Dev.811 (Ahmed Hassan). **Updated:** 2 Jan 2027.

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
- Repo files: `worker.js`, `wrangler.toml`, `schema.sql`, `migrate_step3.sql`, `migrate_step4.sql`, `migrate_step5.sql`, `README.md`. The site is a separate repo.
- `/data` reads one row (a version number) per visit and re-reads everything only after a change.
- Limits: 20 posts, 20 reports and 30 pins a day per person, 500 a day in total. `/data` sends the newest 2,000 experiences; switch to paging before that.
- Only `SITE_ORIGIN` (in `wrangler.toml`) can sign in or post, so opening `index.html` from a computer no longer works. Change it if the site gets its own domain, and add the domain in Google Cloud too.

## Sign-in (step 3)
- Google sign-in. The Worker checks Google's signature itself, then sets a 30-day HttpOnly cookie. Only a hash of the session key is stored.
- Stored about people: Google account number, display name, posts. Not email or photo.
- Anyone can read. Posting needs sign-in, one review per person per place. People can delete a post or their whole account.
- `GOOGLE_CLIENT_ID` lives only in the API's `wrangler.toml`; the site gets it from `/me`. The Google client secret is not used.
- Posts made before step 3 have no account. The admin can remove them from the place page.

## Moderation (step 4)
- Contact email, public on the site: `dev.811.create@gmail.com`.
- Anyone signed in can report a post. 3 different people reporting hides it until the admin decides.
- Admin actions, on the Account page: Keep, Remove, Block, Unblock. All can be undone. The writer sees hidden posts on their own Account page.
- The admin is set by hand in D1 (`users.is_admin = 1`). No route can make someone an admin.
- A blocked person's Google account number is kept even if they delete the account, so the block still works.
- Turnstile left out on purpose: posting already needs a Google account and has daily limits. Add it if spam appears.
- `public/privacy.html` and `public/terms.html`. Update the privacy page whenever the site stores something new. Not checked by a lawyer.

## Map (step 5)
- MapLibre 5.24.2 from jsDelivr (with integrity checks) and OpenFreeMap streets. Free, no key. Version 6 loads differently and does not suit a single-file site, so stay on 5.
- The library loads only when a map is opened.
- `places.lat` and `places.lng` are empty when there is no pin. Anyone signed in can add a missing pin; only the admin can move one.
- No address search, because the free OpenStreetMap one has strict limits. People tap the map or use "I am there now".
- "Near me" uses the visitor's location in the browser only. It is never sent to the server.

## Site hosting (confirmed 2 Jan 2027)
Cloudflare, Worker `localx` (static files only), deployed from the site's GitHub repo. Expected address: `https://localx.dev811.workers.dev`.
- Only the `public/` folder goes online. `index.html` moved there.
- `public/_headers` sends `X-Robots-Tag: noindex` until launch.

## Proposed for later steps (not yet confirmed by Ahmed)
R2 for photos (Ahmed does not want to add a payment card yet, 2 Jan 2027), Groq or Workers AI.

## Steps
| # | Step | State |
|---|---|---|
| 1 | Front end rebuilt around places and experiences; bugs fixed | Done |
| 2 | Shared database: Worker + D1, read, post and delete own. Samples and the sample map removed | Done. Live 1 Jan 2027 (API 0.2.0) |
| 2b | Put the site online on Cloudflare | Done. Live 2 Jan 2027, checked as an outside visitor |
| 3 | Google sign-in, account page, delete account, one review per person per place | Done. Live 2 Jan 2027 (API 0.3.0), sign-in tested by Ahmed |
| 4 | Report button, auto-hide, review queue, blocking, privacy and terms | Done. Live 2 Jan 2027 (API 0.4.0). Removal tested by Ahmed after a fix to the removed posts list |
| 5 | Real map, pins, "Near me" | Built (API 0.5.0); local tests pass (24 backend, 25 browser, with stand-in street tiles). Awaiting migration and deploy |
| 6 | Google-indexable place pages and link previews | Next |
| 7 | Helpful votes, follows, collections, AI help | |
| Later | Photo upload, compressed in the browser, stored in R2 | Needs a payment card on Cloudflare |

## Before launch
- Remove the `X-Robots-Tag` line from `public/_headers`.
- Pick one city and collect 30-50 real experiences.