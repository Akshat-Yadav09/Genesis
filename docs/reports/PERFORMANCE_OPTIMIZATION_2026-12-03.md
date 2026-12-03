# Performance optimization evidence — 2026-12-03

## Follow-up: mobile loader and Timeline card delivery

The user supplied a new Lighthouse 13.5.0 mobile report for `http://192.168.124.5:3000/`: Performance 65, FCP 1.39 s, LCP 7.83 s, TBT 347 ms, CLS 0.010, and 3.49 MB transferred. That URL served `next dev` (Turbopack HMR, React development runtime, and Next DevTools), so its score is diagnostic only and cannot be compared directly with production. The HTTP/HTTPS, HTTP/2, source-map, and bfcache findings are also affected by the local development setup; production security still needs separate verification.

For a controlled follow-up, Lighthouse 13.5.0 / Chrome 158 ran three mobile navigation audits per variant in the same isolated local production-build environment on `127.0.0.1:3001`, with default mobile simulated throttling and a clean profile for each run. Both variants used the responsive Timeline card backs. The sole measured difference was the loader duration (original 1,800 + 250 + 700 ms versus 900 + 120 + 500 ms). Results below are medians; individual Performance scores were 53/75/78 before and 76/84/83 after.

| Metric | Same-profile before | After | Result |
|---|---:|---:|---|
| Mobile Performance | 75 | 83 | Requested median >80 met locally |
| FCP | 1.37 s | 1.37 s | Essentially unchanged |
| LCP | 4.49 s | 4.45 s | Still above the 2.5 s target |
| Speed Index | 3.92 s | 3.22 s | Improved |
| TBT | 314 ms | 86 ms | Improved |
| CLS | 0.0019 | 0.0100 | Low, but increased |
| Transfer | 2.02 MB | 2.02 MB | Unchanged by loader timing |

The four Timeline card-back WebPs were delivered at 384 px wide, totalling 146,068 B in the production trace, versus about 835 KB of full-size WebPs in the supplied development audit. This is a cross-environment transfer comparison, not an isolated speed attribution. Original artwork was retained. The Purple Ringed Planet remained eager, high-priority, and discoverable in the initial HTML. Results are lab evidence with meaningful run-to-run variability, not a promise that every run or real visitor scores above 80. Browser QA and final validation status follow in the task handoff.

## Scope and method

This report covers the performance optimization changes in the current worktree. Lighthouse 13.5.0 / Chrome 158 was run three times per form factor against a production build on localhost (`127.0.0.1`), built from an isolated copy of the application to avoid touching the active development server's `.next` output. The supplied Lighthouse report described an earlier production-host baseline; the host, cache, and run environment differ, so before/after results are directional lab evidence, not a controlled same-host comparison or field Web Vitals.

## Measured results

| Metric | Supplied production baseline (3-run median) | Optimized local build (3-run median) | Status |
|---|---:|---:|---|
| Mobile Performance | 65 | 75 | Improved, target >80 not met |
| Mobile FCP | 1.24 s | 1.38 s | Slightly slower; environment differs |
| Mobile LCP | 3.09 s | 6.23 s | Regressed / target ≤2.5 s not met |
| Mobile Speed Index | 4.60 s | 4.32 s | Improved, target ≤3.4 s not met |
| Mobile TBT | 1,631 ms | 84 ms | Improved, target ≤200 ms met |
| Mobile CLS | 0.0083 | 0.0019 | Low |
| Mobile transfer | 13.93 MiB | 2.58 MiB | 81.5% lower |
| Desktop Performance | 96 | 97 | Similar |
| Desktop FCP | — | 0.30 s | Local lab result |
| Desktop LCP | — | 1.11 s | Local lab result |
| Desktop Speed Index | — | 1.37 s | Local lab result |
| Desktop TBT | — | 0 ms | Local lab result |
| Desktop CLS | — | 0.0005 | Low |
| Desktop transfer | — | 2.57 MiB | Local lab result |

Mobile individual final runs were Performance 75/72/82 and LCP 6.35/6.23/4.49 seconds; desktop runs were Performance 96/98/97 and LCP 1.17/0.90/1.11 seconds. Variability is material. Mobile's final LCP element is the Purple Ringed Planet. Its observed LCP breakdown is dominated by render delay (roughly 90% in two detailed runs); that unresolved delay, plus the fixed non-skippable loading experience and lab variability, needs targeted follow-up. Do not infer that the mobile LCP target is met from the transfer/TBT improvements.

The older user-supplied report states Performance 68, LCP 3.1 s, Speed Index 6.1 s, TBT 860 ms, main-thread work 11 s, and 13.96 MiB transfer. Fresh production-host baseline medians differed (Performance 65, LCP 3.09 s, Speed Index 4.60 s, TBT 1.63 s, 13.93 MiB); the fresh baseline is used above for the directional comparison.

## Asset work

Original source files were retained. Content-hashed delivery copies preserve embedded vector text/shapes while recompressing embedded/raster artwork:

| Assets | Original total | Optimized delivery total | Reduction |
|---|---:|---:|---:|
| Four Timeline stage SVGs | 11,514,621 B | 1,042,136 B | 90.95% |
| Prize pattern SVG | 2,257,987 B | 59,336 B | 97.37% |
| Woody prize SVG | 1,007,838 B | 209,163 B | 79.25% |
| Cosmic background | 1,189,642 B | 23,734 B mobile / 59,100 B desktop | responsive variants |
| About background | 1,168,758 B | 91,394 B mobile / 247,692 B desktop | responsive variants |

## Implementation and verification

- Optimized responsive assets and updated their owning sections; original source artwork remains in place.
- Added one-year immutable caching only for content-hashed `/landing-pages/optimized/` assets.
- Added explicit dimensions to Prize Pool badge imagery and changed the 4.01:1 Hero floor from distortion (`object-fill`) to proportional cropping (`object-cover`). The browser smoke test confirmed character/platform attachment, but did not include matching before/after source screenshots to assess all crop details.
- Reduced offscreen Memories setup and Timeline particle geometry work; paused CSS keyframes only while the main landing content is inert beneath the existing loader.
- Added `.github/workflows/lighthouse.yml` and `lighthouserc.json`. The workflow ran successfully locally through Lighthouse CI; budgets are intentionally warnings. CI itself has not run on GitHub.
- `npm run build`: pass in isolated production copy (Next.js 16.4.2).
- `npx next typegen`: pass in isolated copy.
- `npx tsc --noEmit`: pass in isolated copy.
- `npm run lint`: pass (0 errors, 127 warnings, including bundled skill/tooling content under `.agents/` and existing raw `<img>` usage). Targeted ESLint on changed TS/TSX files: zero errors, 33 `<img>` warnings.
- `git diff --check`: pass. Lighthouse config JSON parses and the LHCI assertions ran as warning-only checks.
- Browser QA: Chrome Headless 158 at 320, 390, 430, 768, 1024, 1440, 1920px and 844×390 landscape showed no horizontal overflow; Hero attachment and Countdown/About overlap looked intact; menu/FAQ click toggles worked; optimized files returned 200 with immutable headers. Keyboard/touch testing and matched pre/post screenshots were not completed; reduced-motion verification was partial.

## Outstanding issues / limitations

1. Mobile Performance >80, LCP ≤2.5 s, and Speed Index ≤3.4 s are not achieved. Investigate Purple Ringed Planet's render delay on the final mobile production trace; preserve the agreed loading screen design and timing.
2. The current Next.js 16.4.2 build emitted a security advisory/fatal warning on an earlier attempt and passed on a later isolated build. Review the applicable advisory and decide whether to authorize the security upgrade; no dependency upgrade was made here.
3. Global lint is not clean. Existing skill/tooling files are traversed and emit numerous errors/warnings; establish an app-scoped lint policy or repair that baseline separately rather than claiming lint passed.
4. Browser QA observed six sponsor SVG 404s matching files already deleted in the user's pre-existing worktree. Those deletions/replacements were not modified or restored by this work.
5. No GitHub CI run, keyboard/touch test, assistive-technology test, production deployment, or field Web Vitals observation is included.
