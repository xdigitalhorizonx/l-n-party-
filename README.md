# L&N Party Rentals & Event Hall

Website for L&N Party Rentals, Carson City, NV: party rentals plus the event hall on Dori Way.
Built by Digital Horizon. English at `/`, Spanish at `/es/`.

## Build

No dependencies. `node build/build.mjs` writes the static site to `dist/` (Vercel runs this on deploy).

- `build/content.mjs`: all copy, English + Spanish, plus the business details (NAP).
- `build/build.mjs`: page template, JSON-LD, robots.txt.
- `src/styles.css`, `src/app.js`: styles and interactions (GSAP + ScrollTrigger, self-hosted).
- `assets/`: photos, fonts, logo, floor plan.

## Before launch

- Preview is set to noindex (meta, robots.txt, X-Robots-Tag). Remove at launch.
- Add canonical, absolute hreflang and absolute schema URLs once the domain is known.
