# GENESIS project structure

## Application entry points

- `app/page.tsx` owns the landing-page controller and Home section.
- `app/components/` contains the live section and shared UI components.
- `app/hooks/` contains reusable React/GSAP section hooks.
- `app/lib/` contains browser utilities such as sound and timeline particles.
- `app/data/` contains FAQ and Memories content data.
- `app/styles/` contains section-specific stylesheets; `app/globals.css` remains the global entry.
- `app/brochure/route.ts` serves the brochure at `/brochure`.
- `app/globals.css` contains the shared section styling and responsive rules.

## Production assets

Active browser assets live under `public/landing-pages/<section>/<category>/`:

- `home/{backgrounds,characters,planets,props,ui}`
- `about/{backgrounds,ui}`
- `timeline/{backgrounds,stages,ui}`
- `prize-pool/{backgrounds,characters,badges,ui}`
- `sponsors/{backgrounds,logos,cards,ui}`
- `faq/{backgrounds,ui}`

The brochure is authoritative at `public/documents/GENESIS_6_BROCHURE_.pdf`.

Reference assets live in `design/reference-assets/`; original/staging artwork lives in `design/source-artwork/`. These files are not imported by the browser runtime.

## Adding assets

Place new production artwork in the section/category directory that owns it. Reference it with a root-relative URL such as `/landing-pages/home/props/example.webp`; never include `/public/` in a runtime URL.
