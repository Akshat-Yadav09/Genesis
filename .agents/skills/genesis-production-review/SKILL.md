---
name: genesis-production-review
description: Aggregate pre-merge or pre-release evidence for GenesisWebsite2026 and review diffs for factual accuracy, Next.js correctness, accessibility, testing, security, performance/SEO, observability, and release readiness.
---

# Genesis Production Review

This is the final read-only evidence aggregator. It does not replace the focused testing, security, performance/SEO, or observability/release skills, and it never turns a checklist or intended future work into a passing result.

## Workflow
1. Read `AGENTS.md`, `docs/project/ARCHITECTURE.md`, `docs/project/QUALITY_GATES.md`, and `docs/project/PLAN.md`.
2. Determine review base and inspected diff; never infer unexamined code.
3. Inspect for factual drift in event dates, sponsors, prizes, links and registration CTA behavior.
4. Review for TypeScript/Next.js mistakes, SSR/client boundary problems, hydration errors, GSAP/Motion/CSS transform conflicts and missing effect cleanup.
5. Review keyboard, mobile layout, reduced-motion, brochure behavior, external links and assets.
6. Collect focused evidence from `genesis-testing-qa`, `genesis-security-hardening`, `genesis-performance-seo`, and `genesis-observability-release` when those disciplines apply. Do not rerun a specialist audit merely to fill a matrix; request or mark missing evidence.
7. Reuse current, attributable parent or CI results for `npm run lint`, `npx next typegen`, `npx tsc --noEmit`, and `npm run build`. Run only checks that lack valid evidence; if a check is not feasible, state why and do not mark it passed.
8. For dependencies, review confirmed advisory output instead of guessing that a version is vulnerable.
9. Provide findings ordered by severity with file references and reproducible observations; distinguish measured failures, source-based risks, and suspicions.

## Constraints
Do not modify files by default. Do not deploy, merge, publish comments, change Git remotes or handle secrets without explicit authorization.

## Output
**Summary:** readiness and biggest concern.
**Findings:** severity, file/line (when available), impact, remedy.
**Release evidence matrix:** one row each for deterministic checks, testing/QA, accessibility, security, performance/SEO, and observability/release. Use `Pass`, `Fail`, `Not run`, or `Not applicable`; include source/artifact, environment/date, owner, and gaps.
**Verification:** commands run, output results, and visual checks actually performed.
**Open decisions:** anything requiring project-owner approval.
