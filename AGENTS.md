<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Genesis agent delegation

Use the project roles in `.codex/agents/` for changes that benefit from delegation. Keep the main agent responsible for scope, file ownership, integration, and final validation.

1. Ask `architecture_explorer` to trace the affected routes, components, assets, and interactions. Use its findings to define acceptance criteria and assign an explicit, exclusive file list to each implementation agent.
2. Give `frontend_engineer` ownership of UI structure, layout, semantics, and UI state. Give `motion_engineer` ownership of animation timing, scroll behavior, and lifecycle. Run them in parallel only when their file lists are disjoint. Assign shared files such as `app/page.tsx` or `app/globals.css` to one agent, or hand them off sequentially. Close completed agent threads to free slots.
3. Integrate the implementation and start the local app. Give `browser_qa` the URL, acceptance criteria, and any visual baseline. Give `production_reviewer` the final diff, its comparison base, and the QA evidence. Recheck affected behavior after fixes.
4. The main agent runs `npm run lint`, `npx next typegen`, `npx tsc --noEmit`, and `npm run build`. Report actual outcomes and coverage gaps. Record material architecture decisions in `docs/project/DECISIONS.md`.

For production-readiness work, use `genesis-testing-qa` for repeatable verification, `genesis-security-hardening` for threat/control evidence, `genesis-performance-seo` for measured performance and discovery evidence, and `genesis-observability-release` for signals, staging, rollback and post-deploy readiness. The main agent owns acceptance criteria and integration; `browser_qa` supplies test evidence; `production_reviewer` aggregates the evidence without converting missing checks into passes. These skills do not grant permission to deploy or mutate production.

Subagents inherit the parent session's sandbox. Run exploration, browser QA, and review in a parent launched with `codex -s read-only -a never`. Run implementation and integration in a separate parent launched with `codex -s workspace-write -a never`. Carry forward the task, owned paths, diff base, and QA findings between sessions. Start runtime tools and generate build artifacts from the writable session.

Project documentation lives in `docs/project/`; reference and design exports live in `design/reference-assets/`. Read the relevant project guides there before implementation.

Preserve Genesis branding, assets, and approved event facts (`GENESIS 6 / 2027` — AIT Pune's 24-hour student Game Jam / Hackathon by the GDXR / AR-VR Club, `5 MARCH – 6 MARCH, 2027`). Keep changes scoped, avoid unnecessary dependencies, and keep secrets out of files and reports. Push, merge, and deploy only with explicit approval.

## Non-regression & verification rules

- **Do not break working sections:** Unless a task explicitly owns them, do not modify `app/hooks/useSectionTransitions.ts`, `app/styles/section-transitions.css`, `app/components/MemoriesSection.tsx` (Three.js / GSAP Observer), `app/components/PrizePoolSection.tsx` canvas scaling, ADR-012 `CountdownSection`/`AboutSection` seam spacing, or the `#timeline` responsive 4K desktop (`timeline-arena-4k-desktop.06b340f33713.webp`) and mobile lossless (`timeline-arena-mobile-lossless.3ca1bf4898fc.webp`) backgrounds.
- **Step-by-step isolation:** Implement one task at a time on a feature branch, inspect `git diff` and `git diff --check`, and run verification checks before moving to the next task.
- **Safe validation when `next dev` is running:** Run `npx eslint <changed-files>`, `npx next typegen`, `npx tsc --noEmit`, and headless browser checks against the running server (`390×844` mobile and `1440×900` desktop, checking `0` console/network errors and `0px` horizontal overflow). Run `npm run build` when `next dev` is stopped or in an isolated copy so `.next/` is not corrupted for an active dev session.

## Frontend design skill selection

Project-local skills under `.agents/skills/` supplement, but do not override, repository instructions or the Genesis-specific skills.

- Use `design-taste-frontend` (Taste) for visual direction, typography, composition, and visual identity.
- Use `ui-ux-pro-max` for design systems, responsiveness, layout, and usability.
- Use `impeccable` for design critique, accessibility, consistency, and final polish.
- Keep `genesis-ui-engineering`, `genesis-accessibility-ux`, the Genesis motion skills, `genesis-testing-qa`, `genesis-security-hardening`, `genesis-performance-seo`, `genesis-observability-release`, and `genesis-production-review` authoritative for project facts, architecture, animation ownership, verification evidence, security, performance/discovery, operations, and release gates. Do not invoke overlapping general skills when a narrower Genesis skill already answers the task.
- Do not enable Taste or Impeccable hooks, Impeccable live mode, or commands that bypass approvals or sandboxing. Treat their scripts and datasets as optional local tools; review a command before running it and never allow it to install dependencies or modify unrelated files.
