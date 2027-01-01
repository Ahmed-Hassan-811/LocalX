# LocalX

A site where people share experiences of places they have visited, so others can find those places easily. Like Google Reviews, but a dedicated site.

**Owner:** Dev.811 (Ahmed Hassan)

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site: page, styles and code in one file. No build step. Open it in a browser to run it. |
| `README.md` | This file. |

## How the data works

- A **place** is somewhere you can go: name, area, category.
- An **experience** is one person's review of a place: stars, story, tip, photo.
- One place has many experiences. If someone posts about a place with the same name and area, the post joins that place.
- Ratings are calculated from the experiences and never stored.

## Status

**Step 1 (done): front end.** Posts are saved only in the browser that made them, so visitors cannot see each other's posts yet.

**Step 2 (next): shared database.** Cloudflare Worker + D1. Only the `DATA LAYER` block in `index.html` changes.

## Before going public

- Empty the two lists in `SAMPLES` (invented content, labelled "Sample" on screen).
- Finish sign-in, bot checks, rate limits and a report button.