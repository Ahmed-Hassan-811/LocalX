# LocalX

A site where people share experiences of places they have visited, so others can find those places easily. Like Google Reviews, but a dedicated site.

**Owner:** Dev.811 (Ahmed Hassan)

## Files

| File | What it is |
|---|---|
| `public/index.html` | The whole site: page, styles and code in one file. No build step. |
| `public/preview.png` | Picture shown when a link without its own photo is shared. |
| `public/robots.txt` | Tells search engines where the sitemap is. |
| `site-worker.js` | Builds each place's page for WhatsApp, Facebook and Google, and the sitemap. |
| `public/privacy.html` | Privacy page. Update it whenever the site starts storing something new. |
| `public/terms.html` | The rules people agree to when they sign in. |
| `public/_headers` | Security headers. Also hides the site from Google until launch. |
| `wrangler.toml` | Deploy settings. Cloudflare reads it on every push. |
| `README.md` | This file. |

The backend is a separate repo: `localx-api` (Cloudflare Worker + D1). Its address is `API_URL` in `public/index.html`.

## Deploying

Address: `https://localx.dev811.workers.dev`

Pushing to `main` deploys automatically. Cloudflare Worker name: `localx`. Build command: empty. Deploy command: `npx wrangler deploy`.

## How the data works

- A **place** is somewhere you can go: name, area, category.
- An **experience** is one person's review of a place: stars, story, tip, photo.
- One place has many experiences. A post about a place with the same name and area joins that place.
- Ratings are calculated from the experiences and never stored.
- A place can have a map pin. Anyone signed in can add a missing one; only the admin can move it.
- The map uses MapLibre and OpenFreeMap. Both are free and need no key.
- Saved hearts stay in the visitor's own browser.
- Anyone can read. Posting needs Google sign-in, with one review per person per place.
- People can delete their own posts, or their whole account, from any device.

## Status

- **Step 1 (done):** front end
- **Step 2 (done):** shared database, hosted on Cloudflare
- **Step 3 (done):** Google sign-in
- **Step 4 (done):** report button, review queue, blocking, privacy and terms pages
- **Step 5 (done):** real map, pins, nearest first
- **Step 6 (this version):** real addresses, link previews, pages Google can read
- **Later:** photo upload

## Before going public

Remove the `X-Robots-Tag` line from `public/_headers` so Google can find the site. Place pages use the same file.

If the site moves to its own domain, change the address in `public/index.html` (the preview lines at the top), `public/robots.txt`, and `SITE_ORIGIN` in the API's `wrangler.toml`.