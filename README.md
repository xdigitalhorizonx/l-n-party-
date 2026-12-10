# L&N Party Rentals & Event Hall

Website for L&N Party Rentals, Carson City, NV: party rentals plus the event hall on Dori Way.
Built by Digital Horizon. English at `/`, Spanish at `/es/`.

## Build

No dependencies. `node build/build.mjs` writes the static site to `dist/` (Vercel runs this on deploy).

- `build/content.mjs`: all copy, English + Spanish, plus the business details (NAP).
- `build/build.mjs`: page template, JSON-LD, robots.txt, sitemap.xml, llms.txt.
- `src/styles.css`, `src/app.js`: styles and interactions (GSAP + ScrollTrigger, self-hosted).
- `assets/`: photos, fonts, logo, floor plan.

## Search and AI crawlers

Launched on https://www.lnpartyrentals.com (set as `SITE` in `build/build.mjs`; the bare domain redirects there).

- `build/build.mjs` writes `robots.txt`, `sitemap.xml` (both languages, with hreflang) and `llms.txt` (a plain-text summary for AI assistants, built from the page copy).
- Pages carry a canonical link, absolute hreflang and absolute schema URLs.
- `vercel.json` sends `X-Robots-Tag: noindex` on every host except www.lnpartyrentals.com, so the vercel.app copies stay out of search.

## Photos

Each page photo in `assets/img/` has a 600px-wide copy (`<name>-600.webp`) that phones download; the three top photos also have a `-400.webp` copy. When you add or replace a photo, regenerate its copies (WebP, quality 78), or phones keep showing the old picture.
