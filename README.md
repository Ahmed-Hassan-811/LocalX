# LocalX

A site where people share experiences of places they have visited, so others can find those places easily. Like Google Reviews, but a dedicated site.

**Owner:** Dev.811 (Ahmed Hassan)

## Files

| File | What it is |
|---|---|
| `public/index.html` | The whole site: page, styles and code in one file. No build step. |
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
- Saved hearts stay in the visitor's own browser.
- A post can be deleted only from the browser that made it, until sign-in is added.

## Status

- **Step 1 (done):** front end
- **Step 2 (this version):** shared database
- **Step 3 (next):** Google sign-in

## Before going public

Remove the `X-Robots-Tag` line from `public/_headers` so Google can find the site.

Finish sign-in, bot checks, a report button, and the privacy and terms pages.