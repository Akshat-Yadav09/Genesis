# GENESIS Website — Staged Improvement Plan (Codex Execution Guide)

> **Purpose:** Step-by-step execution plan derived from the full-site audit of `Genesis/` (`main` at `a9514d2`).  
> **Workflow:** Execute **Phase 1 (Tasks 1–4)** one task at a time on a dedicated branch. Run all required checks after **each** task before committing or starting the next task. **Phase 2 (Tasks 5–8)** is documented for a follow-up pass.

---

## Global Rules & Non-Regression Guardrails (Required for Every Step)

1. **Repository & Branching**
   - Work in `/home/akshaty/Documents/radomStuffNotGames/Website/Genesis`.
   - Create a dedicated branch from `main` (e.g., `git checkout -b feat/site-polish-phase1`) before editing.
   - Complete and verify **one task at a time**, committing each passing task cleanly before moving to the next.
2. **Do Not Break the Rest of the Website**
   - **Do NOT modify** unless explicitly required by the current task:
     - `app/hooks/useSectionTransitions.ts` and `app/styles/section-transitions.css` (sticky-stack scroll architecture, ADR-008)
     - `app/components/MemoriesSection.tsx` and `app/components/CurveMemoriesGallery.tsx` (Three.js WebGL & GSAP Observer lifecycle, ADR-005 / ADR-009)
     - `app/components/PrizePoolSection.tsx` (1440×1024 dynamic canvas scaling)
     - `app/components/CountdownSection.tsx`, `app/styles/countdown-section.css`, and `app/components/AboutSection.tsx` (ADR-012 boundary clearance)
     - `#timeline` background assets and responsive container in `app/components/TimelineSection.tsx` (`timeline-arena-4k-desktop.06b340f33713.webp` / `timeline-arena-mobile-lossless.3ca1bf4898fc.webp`)
   - Preserve all approved event facts: **GENESIS 6 (2027)**, **5 MARCH – 6 MARCH, 2027**, **Army Institute of Technology (AIT), Pune**, **GDXR / AR-VR Club**, prize amounts, Unstop link, brochure `/brochure`, and organizer contacts.
   - Never add dependencies or touch unrelated files.
3. **Required Verification After Every Step**
   - Run static checks:
     - `npx eslint <changed-files>` → `0` errors
     - `npx next typegen && npx tsc --noEmit` → exit `0`
     - `git diff --check` → no whitespace errors; inspect `git diff` to confirm only intended files changed
   - Run browser checks (against `http://localhost:3000` at both **`1440×900`** desktop and **`390×844`** mobile):
     - `0` uncaught `pageerror` / `console.error`
     - `0` HTTP `>= 400` responses or broken `<img>` elements (`naturalWidth === 0`)
     - `0px` horizontal overflow (`documentElement.scrollWidth === clientWidth` and `main.scrollWidth === main.clientWidth`)
     - Scroll through `#hero` → `#contact` to confirm sticky transitions and neighboring sections remain intact
   - Production build check:
     - If `next dev` is **not** running, run `npm run build`.
     - If `next dev` **is** running on `.next/`, verify `npm run build` in an isolated temporary copy (or restart `next dev` afterwards) so `.next/dev` is not corrupted.

---

## Phase 1 — High-Impact Fixes (Execute One by One Now)

### Task 1: Align SEO Metadata, OpenGraph & Cache Meta Tags
- **Problem:**
  - `app/layout.tsx` currently sets `title: "GENESIS — Brawl Stars Club Tournament | GDAI"` and `"Compete in 3v3 showdowns"`, which conflicts with `AboutSection.tsx` (`"The GDXR Club ... Sixth Edition of GENESIS 2027"`) and `app/data/faqData.ts` (`"Army Institute of Technology's (AIT) student-driven Game Jam, powered by the AR-VR Club ... 24-hour hackathon"`).
  - `app/layout.tsx` includes `Cache-Control: no-cache, no-store, must-revalidate` `<meta>` tags while `next.config.ts` already manages HTTP cache headers.
  - Missing `openGraph` and `twitter` metadata for link sharing.
- **Owned Files:**
  - `app/layout.tsx`
- **Implementation:**
  1. Update `metadata.title`, `metadata.description`, and `metadata.keywords` to accurately represent **GENESIS 6 (2027)** — AIT Pune's 24-hour student Game Jam & Hackathon hosted by the GDXR / AR-VR Club.
  2. Remove the `other` `Cache-Control` / `Pragma` / `Expires` `<meta>` block.
  3. Add `openGraph` (`title`, `description`, `type: "website"`, `images`) and `twitter` (`card: "summary_large_image"`, `title`, `description`, `images`) pointing to a verified existing asset under `public/` (e.g., `/assets/landing-master.webp` — verify existence first).
- **Acceptance Criteria:**
  - Rendered `<head>` contains updated `<title>`, `<meta name="description">`, `og:*`, and `twitter:*` tags, and no `http-equiv="Cache-Control"` / `no-store` meta tags.
  - Visual layout and body content are completely unchanged.
- **Verification & Commit:**
  - Run `npx eslint app/layout.tsx`, `npx next typegen`, `npx tsc --noEmit`, `git diff --check`, and inspect rendered `<head>` tags on `http://localhost:3000`.
  - Commit: `git commit -m "Align metadata and OpenGraph tags with GENESIS 6 event details"`

#### Ready-to-Paste Codex Prompt — Task 1
```text
Read AGENTS.md and docs/project/IMPROVEMENT_PLAN.md first, and follow all Global Rules & Non-Regression Guardrails.
Execute ONLY Task 1 (app/layout.tsx):
1. Create branch feat/site-polish-phase1 from main if not already on it.
2. Update metadata in app/layout.tsx to match the actual event in AboutSection.tsx and app/data/faqData.ts (GENESIS 6 / 2027 — AIT Pune's 24-hour Game Jam & Hackathon by the GDXR / AR-VR Club; remove "Brawl Stars Club Tournament | GDAI" and "3v3 showdowns").
3. Remove the `other` Cache-Control / Pragma / Expires meta block.
4. Add `openGraph` and `twitter` metadata using a verified existing image in public/ (check exact file path on disk first).
5. Run `npx eslint app/layout.tsx`, `npx next typegen`, `npx tsc --noEmit`, `git diff --check`, and verify rendered <head> tags plus zero console/network errors on http://localhost:3000. Do not touch any other files. Commit Task 1 cleanly.
```

---

### Task 2: Sync Timeline Screen-Reader Copy with Visible Stage Artwork
- **Problem:**
  - In `app/components/TimelineSection.tsx` (lines 8–49), the `sr-only` `details` array for Stage 03 (`Round 2 — Offline`) still says `"Dates: To be announced"` and `"Venue: To be announced"`, while the visible Stage 03 card back (`event-special-1.png`) displays `"Dates: 5–6 March 2027"` and `"Venue: Army Institute of Technology"`.
- **Owned Files:**
  - `app/components/TimelineSection.tsx` (only the `stages` metadata array; lines 8–49)
- **Implementation:**
  1. Update Stage 03 `details` to `["Format: Offline", "Dates: 5–6 March 2027", "Venue: Army Institute of Technology, Pune"]`.
  2. Verify Stages 01, 02, and 04 `details` accurately reflect their visible front/back cards (keep `"To be announced"` only where the visible card says TBA or has no date yet).
  3. **Do NOT** modify the `<section id="timeline">` background wrapper, `<img ...>` background assets, card flip classes, or `timelineParticles.ts`.
- **Acceptance Criteria:**
  - Screen-reader DOM text for Stage 03 matches the visible `5–6 March 2027` and `Army Institute of Technology, Pune` copy.
  - `#timeline` desktop (`1440×900`) and mobile (`390×844`) visuals, card flips, and particle progress remain identical.
- **Verification & Commit:**
  - Run `npx eslint app/components/TimelineSection.tsx`, `npx next typegen`, `npx tsc --noEmit`, `git diff --check`, and verify `#timeline` in headless browser (`1440×900` & `390×844`, `0` console errors, `0px` overflow).
  - Commit: `git commit -m "Sync Timeline Stage 03 screen-reader dates and venue"`

#### Ready-to-Paste Codex Prompt — Task 2
```text
Follow AGENTS.md and docs/project/IMPROVEMENT_PLAN.md. Execute ONLY Task 2 (app/components/TimelineSection.tsx):
1. Update the `stages` array `details` for Stage 03 ("Round 2 — Offline") from "To be announced" to match the visible Stage 03 card ("Dates: 5–6 March 2027", "Venue: Army Institute of Technology, Pune").
2. Do NOT touch the #timeline background markup, 4K/lossless WebP paths, card flip CSS, or timelineParticles.ts.
3. Run `npx eslint app/components/TimelineSection.tsx`, `npx next typegen`, `npx tsc --noEmit`, `git diff --check`, and verify #timeline renders identically at 1440x900 and 390x844 with zero console errors or overflow. Commit Task 2 cleanly.
```

---

### Task 3: Make `#faq` Fill Full Viewport Height on Desktop
- **Problem:**
  - On `1440×900` desktop, `.genesis-faq` renders at `664px` height, leaving ~236px at the bottom of the viewport where `#contact` (`BRAWL STARS` + `CONTACT US` + `APOORVA`) peeks underneath `#faq`.
- **Owned Files:**
  - `app/styles/faq-section.css`
- **Implementation:**
  1. Give `.genesis-faq` `min-height: 100vh; min-height: 100dvh;` and vertically center `.genesis-faq__layout` cleanly (e.g., `display: flex; flex-direction: column; justify-content: center;`) while preserving existing padding, `z-index: 10`, responsive grid on `>= 1024px`, and `< 1024px` category transition behavior.
  2. Verify that when an FAQ accordion opens and content grows taller than `100vh`, `.genesis-faq` expands naturally without clipping (`min-height`, never fixed `height`).
  3. **Do NOT** edit `useSectionTransitions.ts` or `section-transitions.css`.
- **Acceptance Criteria:**
  - On `1440×900` and `1920×1080`, `#faq` `offsetHeight >= viewportHeight` and `#contact` does not peek underneath `#faq` when `#faq` is aligned at `top: 0`.
  - All 4 FAQ categories (`GENERAL`, `TECHNICAL`, `PRIZES`, `LOGISTICS`) and accordion items expand/collapse cleanly via click and keyboard (`Enter`/`Space`).
  - No horizontal overflow on `390×844` or `1440×900`.
- **Verification & Commit:**
  - Run `npx next typegen`, `npx tsc --noEmit`, `git diff --check`, and test `#sponsors` → `#faq` → `#contact` scroll + FAQ tabs/accordions in headless browser at `1440×900`, `1920×1080`, and `390×844`.
  - Commit: `git commit -m "Ensure FAQ section fills viewport height cleanly"`

#### Ready-to-Paste Codex Prompt — Task 3
```text
Follow AGENTS.md and docs/project/IMPROVEMENT_PLAN.md. Execute ONLY Task 3 (app/styles/faq-section.css):
1. Update .genesis-faq in app/styles/faq-section.css so it fills at least 100vh / 100dvh and centers its layout cleanly on tall screens without clipping when accordions expand.
2. Do NOT touch useSectionTransitions.ts, section-transitions.css, FAQSection.tsx, or FAQAccordionItem.tsx.
3. Verify in headless browser at 1440x900, 1920x1080, and 390x844 that #faq offsetHeight >= viewportHeight, #contact no longer peeks underneath #faq, all 4 FAQ tabs + accordions work, and horizontal overflow is 0px. Run `npx next typegen`, `npx tsc --noEmit`, and `git diff --check`, then commit Task 3 cleanly.
```

---

### Task 4: Add Contact Footer Attribution & Accessible "Back to Top" Control
- **Problem:**
  - Once scrolled past `#hero`, visitors have no way to jump back to the top without manually scrolling all `11,000+px` back up.
  - `#contact` ends abruptly after the Instagram/LinkedIn buttons with no footer attribution.
- **Owned Files:**
  - `app/components/ContactSection.tsx` (note: keep Client/Server boundary clean — if adding an `onClick` handler, either add `"use client"` or extract a small client `"BackToTopButton"` component or use `<a href="#hero">`! Using `<a href="#hero">` or a tiny `"use client"` button scrolling `<main>` cleanly works; check how `<main>` scrolls because `<main>` is the `h-screen overflow-y-auto` scroll container, NOT `window`!)
  - `app/styles/contact-section.css`
- **Implementation:**
  1. **Important scroll-container detail:** In `app/page.tsx`, `<main>` is the scroll container (`h-screen overflow-y-auto`), while `document.getElementById("hero")?.scrollIntoView(...)` or scrolling `closest("main")` to `0` jumps back to top. Verify it scrolls smoothly when `prefers-reduced-motion: no-preference` and instantaneously when `prefers-reduced-motion: reduce`.
  2. Add a clean, low-profile footer bar at the bottom of `#contact` with:
     - Attribution text (`GENESIS 6 • GDXR Club, Army Institute of Technology, Pune`)
     - Accessible `"Back to top ↑"` button (`min-height: 44px`, `min-width: 44px`, visible `:focus-visible` outline, matching the dark-blue pill style of `.genesis-contact__map-link`).
  3. *(Optional, only if clean and non-intrusive)*: Check if the existing disabled side dock in `app/page.tsx` (lines 1007–1092) should stay disabled or be wired cleanly; **prefer keeping `app/page.tsx` untouched in Task 4** unless explicitly requested, so `ContactSection` stays completely isolated.
- **Acceptance Criteria:**
  - `"Back to top"` button is `>= 44×44px`, keyboard-focusable, and returns the `<main>` scroller cleanly to `#hero` (`scrollTop === 0`).
  - `#contact` maintains `0px` horizontal overflow on `390×844` and `1440×900`, and `BRAWL STARS` / map / phone / social links remain fully intact.
- **Verification & Commit:**
  - Run `npx eslint app/components/ContactSection.tsx`, `npx next typegen`, `npx tsc --noEmit`, `git diff --check`.
  - Test clicking `"Back to top"` in headless browser at `1440×900` and `390×844` and verify `main.scrollTop` returns to `0` with zero console errors or overflow.
  - Commit: `git commit -m "Add Contact footer attribution and accessible Back to Top control"`

#### Ready-to-Paste Codex Prompt — Task 4
```text
Follow AGENTS.md and docs/project/IMPROVEMENT_PLAN.md. Execute ONLY Task 4 (app/components/ContactSection.tsx, app/styles/contact-section.css, plus a tiny client BackToTopButton if keeping ContactSection a Server Component):
1. Add a subtle footer row at the bottom of ContactSection with "GENESIS 6 • GDXR Club, AIT Pune" and an accessible "Back to top ↑" button (>= 44x44px, clear :focus-visible ring).
2. Remember <main> is the h-screen overflow-y-auto scroll container (not window), so scroll `closest("main")` (or #hero via scrollIntoView) to top, respecting prefers-reduced-motion.
3. Do NOT touch app/page.tsx or other sections.
4. Run `npx eslint` on changed files, `npx next typegen`, `npx tsc --noEmit`, `git diff --check`, and test the button + 1440x900 / 390x844 layouts in headless browser. Commit Task 4 cleanly.
```

---

## Final Phase 1 Gate (After Task 4)

Before merging `feat/site-polish-phase1` into `main`:
1. Run `npx eslint app/layout.tsx app/components/TimelineSection.tsx app/components/ContactSection.tsx` (0 errors).
2. Run `npx next typegen && npx tsc --noEmit`.
3. Run a production build check (`npm run build` when dev server is stopped, or inside an isolated copy of `Genesis/`).
4. Review `git diff main..HEAD --stat` to verify only the intended files in Phase 1 were modified.
5. Perform a full scroll-through smoke check on `1440×900` and `390×844` across all 8 sections (`#hero` → `#about` → `#timeline` → `#prizepool` → `#memories` → `#sponsors` → `#faq` → `#contact`).

---

## Phase 2 — Deferred Improvements (Backlog for Next Sprint)

1. **Task 5 — Countdown Seam Framing (`CountdownSection.tsx`, `countdown-section.css`):** Adjust vertical offset or compact layout carefully within ADR-012 constraints so the live timer isn't split across the initial `100vh` fold on Hero/About.
2. **Task 6 — Sponsors / Event Partner Polish (`SponsorsSection.tsx`):** Deduplicate repeated `"EVENT PARTNER"` labels, make the `ⓘ` badge / card click open partner links or info modals (or remove `ⓘ` on non-interactive cards), and unify logo card backgrounds (`GAMEDOORA` white pill vs transparent dark logos).
3. **Task 7 — Contact Artwork & Phone SVG Consistency (`ContactSection.tsx`, `contact-background.webp`):** Remove or crop out the top-left `"BRAWL STARS"` game logo in `contact-background.webp` and standardize phone number formatting (`+91 88510 65577` / `+91 92533 56424`).
4. **Task 8 — Loading Screen & Mobile LCP (`LoadingScreen.tsx`):** Skip or shorten the 1.5s simulated loader on repeat visits (`sessionStorage`) while keeping first-visit experience and `prefers-reduced-motion` behavior intact.
