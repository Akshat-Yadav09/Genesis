---
name: genesis-testing-qa
description: Plan, implement, or execute risk-based testing for GenesisWebsite2026, including browser journeys, keyboard and reduced-motion behavior, accessibility checks, visual regression, console/network failures, and CI-ready evidence. Do not use for design critique alone.
---

# Genesis Testing and QA

## Scope and boundaries

Use this skill to turn Genesis interaction requirements into repeatable tests and auditable manual evidence. `genesis-accessibility-ux` defines accessibility expectations; this skill verifies them. Browser QA executes the matrix, while the main agent owns acceptance criteria and integration.

Do not install test dependencies, submit live forms, contact external services, or modify CI without explicit scope and approval. Prefer an existing Playwright or browser setup; if none exists, report the gap instead of claiming automated coverage.

## Workflow

1. Read `AGENTS.md`, `docs/project/ARCHITECTURE.md`, `docs/project/QUALITY_GATES.md`, and the affected route/components.
2. Inventory critical journeys and failure modes. For the current site include `/`, `/brochure`, the internal scroller, navigation/mobile menu, registration CTA, countdown, Timeline, Memories fallback, Sponsors, FAQ, Contact, external links, loading behavior, and error states relevant to the change.
3. Build a risk-based matrix across representative desktop/mobile viewports, keyboard, touch, `prefers-reduced-motion`, and supported browsers. Add 200% zoom and assistive-technology checks when semantics or focus change.
4. Automate stable user-visible behavior when tooling exists. Use role/name locators, isolated state, deterministic fixtures, web-first assertions, and controlled third-party responses. Keep visual baselines environment-pinned.
5. Check browser console, failed requests, broken assets, hydration warnings, focus order, accessible names, overflow, and reverse/re-entry behavior for scroll animations.
6. Record every check as `Pass`, `Fail`, `Not run`, or `Not applicable`; never convert an unexecuted checklist into a pass.

## Evidence contract

Report the route, environment/build, browser and viewport, input mode, exact steps or command, expected and actual result, evidence location, date, and owner. Separate automated from manual coverage and list unavailable tooling and untested risks.

## Definition of done

- Critical journeys have explicit acceptance criteria and coverage status.
- Failures are reproducible and prioritized by user impact.
- Automated tests, when added, are deterministic and runnable locally/CI.
- Manual accessibility or visual claims identify the browser, viewport, and method used.
- No external side effect or production mutation occurred without approval.
