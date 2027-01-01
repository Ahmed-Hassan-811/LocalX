# LocalX - ROADMAP

**Owner:** Dev.811 (Ahmed Hassan). **Updated:** 1 Jan 2027.

## What it is
People share experiences of places they visited so others can find those places easily. Like Google Reviews, but a dedicated site. Not for hosting or booking. Running cost must stay close to zero.

## Design
- **Place** has many **experiences**. Same name + area (ignoring case and spacing) = same place.
- Ratings are calculated from experiences, never stored.
- "Top rated" pulls places with few reviews towards 3.5, so one 5-star review cannot win.
- All user text goes through `esc()` before it reaches the page.
- Storage lives in one `DATA LAYER` block, so the backend can replace it cleanly.

## Proposed stack (not yet confirmed by Ahmed)
Cloudflare static assets + Worker + D1, R2 for photos, Google sign-in, MapLibre + OpenFreeMap, Groq or Workers AI.

## Steps
| # | Step | State |
|---|---|---|
| 1 | Front end rebuilt around places and experiences; bugs fixed | Built, 18 browser checks passed; awaiting Ahmed's own test |
| 2 | Shared database: Worker + D1, read and post | Next |
| 3 | Google sign-in; own posts tied to an account | |
| 4 | Turnstile, rate limits, report button, review queue, privacy and terms | Must be done before public launch |
| 5 | Photo upload, compressed in the browser, stored in R2 | |
| 6 | Real map: drop a pin when posting, "near me" | |
| 7 | Google-indexable place pages and link previews | |
| 8 | Helpful votes, follows, collections, AI help | |

## Before launch
- Empty `SAMPLES` in `index.html`.
- Pick one city and collect 30-50 real experiences.