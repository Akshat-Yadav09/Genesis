---
name: genesis-performance-seo
description: Measure and improve GenesisWebsite2026 loading, interaction, rendering, bundles, media and WebGL behavior, plus metadata, indexability, social previews, structured data, and link health. Do not use for purely aesthetic animation changes.
---

# Genesis Performance and SEO

## Scope and boundaries

Use this skill when performance or discoverability is an acceptance criterion, or when a change affects images, fonts, scripts, client boundaries, GSAP/Three.js, metadata, routes, or public sharing. UI and motion owners implement within their files; this skill defines budgets, measurements, and evidence.

Do not invent universal performance budgets or claim field performance from a lab run. Record a project baseline and obtain owner agreement before making a new threshold release-blocking.

## Workflow

1. Read `AGENTS.md`, `docs/project/ARCHITECTURE.md`, `docs/project/QUALITY_GATES.md`, the affected components/assets, and relevant installed Next.js documentation.
2. Identify the user journey, device/network profile, expected traffic surface, and regression risk. Distinguish initial load, section navigation, WebGL Memories, brochure delivery, and external embeds.
3. Establish or reuse explicit budgets for Core Web Vitals, route/client bundle size, transferred media, long tasks, and animation stability. Record the tool, build, environment, run count, and baseline.
4. Measure a production build. Inspect client/server boundaries, image dimensions/formats/priorities, font loading, third-party scripts, layout shifts, main-thread work, WebGL allocation/cleanup, reduced-motion fallback, and low-end/mobile behavior.
5. Audit metadata and discovery: unique title/description, canonical policy, Open Graph/social images, `robots`, sitemap, manifest where applicable, structured event data, indexability, status codes, and internal/external link health. Preserve approved event facts.
6. Recommend or implement the smallest measurable fix, then rerun the same profile and report before/after results. Keep lab, field, and source-inspection conclusions separate.

## Evidence contract

Report route and journey, commit/build, environment, device/network profile, tool/version, metric/budget, before/after result, run count, artifact location, date, and owner. Use `Pass`, `Fail`, `Not run`, or `Not applicable` for each required check.

## Definition of done

- Performance conclusions are measured against a recorded baseline or approved budget.
- Mobile, reduced-motion, and WebGL fallback behavior are represented where relevant.
- Metadata/indexability checks preserve authoritative event facts.
- Bundle, media, and third-party costs are visible rather than inferred.
- Remaining field-data and production-only gaps are explicit.
