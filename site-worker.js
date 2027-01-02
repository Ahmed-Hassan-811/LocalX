/**
 * LocalX site Worker
 * Owner: Dev.811 (Ahmed Hassan)
 *
 * The site itself is public/index.html. Apps like WhatsApp do not run its code,
 * so without this Worker every link would look the same to them.
 *
 *   /place/<name>-<code>   index.html, with this place's title, preview and reviews written into it
 *   /sitemap.xml           a list of every place, for Google
 *
 * <code> is the first 8 characters of the place's id. Only the code is used to
 * find the place, so a link still works if the name part is mistyped.
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/sitemap.xml') return await sitemap(url, env);
      if (url.pathname.startsWith('/place/')) return await placePage(url, env);
    } catch (err) {
      console.error(err);           // the visitor still gets the normal site below
    }
    return env.ASSETS.fetch(new URL('/', url));
  }
};

async function placePage(url, env) {
  const asset = await env.ASSETS.fetch(new URL('/', url));
  const html = await asset.text();
  let path = '';
  try { path = decodeURIComponent(url.pathname.slice('/place/'.length)); } catch { /* badly formed link */ }

  // Accepts "faisal-mosque-islamabad-8bf05e47" and the full id used by older links.
  const code = /^([0-9a-f]{8})-[0-9a-f]{4}-[0-9a-f-]+$/.exec(path)?.[1] || /(?:^|-)([0-9a-f]{8})$/.exec(path)?.[1];
  const res = code && await env.API.fetch(`https://api/page/${code}`);
  if (res && !res.ok && res.status !== 404) throw new Error(`API answered ${res.status}`);
  if (!res?.ok) return page(asset, html, 404);      // the site opens and says the place was not found

  const data = await res.json();
  const { place, experiences, count, average } = data;
  const right = placePath(place);
  if (url.pathname !== encodeURI(right)) return Response.redirect(url.origin + encodeURI(right), 301);

  const title = `${place.name}, ${place.area} - LocalX`;
  const rating = `★ ${average.toFixed(1)} from ${count} ${count === 1 ? 'experience' : 'experiences'}`;
  const description = cut(`${rating}. "${experiences[0].text}"`, 200);
  const photo = experiences.find(e => e.photo)?.photo;
  const link = url.origin + encodeURI(right);

  const head = `
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(link)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="LocalX">
  <meta property="og:title" content="${esc(`${place.name}, ${place.area}`)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(link)}">
  <meta property="og:image" content="${esc(photo || url.origin + '/preview.png')}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${structuredData(data, link)}</script>
  `;

  // Plain text version for readers that do not run code. The site removes it when it starts.
  const body = `
      <article id="server-page" class="section active">
        <h1>${esc(place.name)}</h1>
        <p>${esc(place.category)} in ${esc(place.area)}. ${esc(rating)}.</p>
        ${experiences.map(e => `<p>★ ${e.stars} ${esc(e.author || 'Anonymous')}: ${esc(e.text)}${e.tip ? ` Tip: ${esc(e.tip)}` : ''}</p>`).join('\n        ')}
      </article>`;

  return page(asset, html
    .replace(/<!--HEAD-->[\s\S]*?<!--\/HEAD-->/, () => head)      // () => stops "$" in a review being treated specially
    .replace('<!--PAGE-->', () => body), 200);
}

// Facts about the place in the format search engines read (schema.org).
function structuredData({ place, count, average }, link) {
  const data = {
    '@context': 'https://schema.org', '@type': 'Place', name: place.name, url: link, address: place.area,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: average.toFixed(1), reviewCount: count, bestRating: 5, worstRating: 1 }
  };
  if (place.lat != null) data.geo = { '@type': 'GeoCoordinates', latitude: place.lat, longitude: place.lng };
  return JSON.stringify(data).replace(/</g, '\\u003c');           // a review can never close the script tag
}

async function sitemap(url, env) {
  const res = await env.API.fetch('https://api/places');
  if (!res.ok) return new Response('Please try again later.', { status: 503 });
  const { places } = await res.json();
  const links = [`<url><loc>${url.origin}/</loc></url>`, ...places.map(p =>
    `<url><loc>${esc(url.origin + encodeURI(placePath(p)))}</loc><lastmod>${new Date(p.changedAt).toISOString().slice(0, 10)}</lastmod></url>`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${links.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

// Keeps the headers from public/_headers, so there is one place to change them.
function page(asset, html, status) {
  const headers = new Headers(asset.headers);
  for (const name of ['ETag', 'Content-Length', 'Content-Encoding', 'Last-Modified', 'CF-Cache-Status']) headers.delete(name);
  headers.set('Cache-Control', 'no-cache');
  return new Response(html, { status, headers });
}

// These two must give the same result as placePath() in public/index.html.
const slug = text => text.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').slice(0, 60).replace(/^-+|-+$/g, '') || 'place';
const placePath = p => `/place/${slug(`${p.name} ${p.area}`)}-${p.id.slice(0, 8)}`;

const cut = (text, max) => text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text;
// SECURITY: everything a person typed goes through esc() before it enters the page.
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));