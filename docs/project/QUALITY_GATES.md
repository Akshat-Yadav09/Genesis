# Genesis quality gates and release checklist

## Required on every change
- [ ] Scope reviewed; event facts and brand assets not unintentionally altered.
- [ ] `npm run lint` passes (Next.js 16 does not automatically lint on build).
- [ ] `npx tsc --noEmit` passes.
- [ ] `npm run build` passes.
- [ ] No secrets, credentials, personal contact data beyond approved public info, or irrelevant files in diff.
- [ ] Keyboard and touch behavior reviewed for changed interactions.
- [ ] Animation reduced-motion behavior verified if movement changed.

## Functional smoke tests
- [ ] Home page loads with hero and every section in order.
- [ ] Mobile menu opens, closes, and links jump to correct sections.
- [ ] Register CTA behavior matches its label and current approved registration flow.
- [ ] Countdown agrees with approved event date and target timezone.
- [ ] FAQ categories and accordion controls work by keyboard.
- [ ] Sponsor links and contact information resolve correctly.
- [ ] `/brochure` serves the intended PDF with correct content type.
- [ ] No hydration errors, uncaught browser console exceptions, or broken images.

## Responsiveness and accessibility
- [ ] Test narrow phone (~360px), common phone (~390px), tablet (~768px), laptop (~1024px), desktop (~1440px).
- [ ] At 200% zoom, no essential content or actions are clipped.
- [ ] Tab order and visible focus are clear; links/buttons have accessible names.
- [ ] Images have appropriate alt text; decorative images are marked as such.
- [ ] Reduced-motion setting does not prevent information from appearing.
- [ ] Autoplay sound is absent; interactive sound uses user activation and sensible controls.

## Evidence rule
Every release claim records the command or manual procedure, result, artifact or log location, environment/build, date and owner. Use `Pass`, `Fail`, `Not run` or `Not applicable`; an unchecked or unexecuted item is never evidence of a pass. Operational capabilities may also record maturity as `Planned`, `Configured`, `Tested` or `Observed`, but planned or configured-only work cannot produce a `Pass`.

## Testing evidence
- [ ] Critical journeys for `/` and `/brochure` have explicit acceptance criteria and coverage status.
- [ ] Homepage navigation, mobile menu, CTA, countdown, FAQ, Contact and changed interactions are exercised with console/network failures recorded.
- [ ] Keyboard, touch, reduced motion, 200% zoom and representative viewport coverage are recorded where applicable.
- [ ] Automated and manual results are separated; browser/version and viewport accompany visual or accessibility claims.
- [ ] Missing Playwright, visual-regression or assistive-technology coverage is reported rather than inferred.

## Security evidence
- [ ] Changed trust boundaries and plausible abuse cases are identified.
- [ ] Route responses, external links/embeds, environment exposure, relevant CSP/headers and `ClientCleanup.tsx` behavior are inspected as applicable.
- [ ] Dependency, secret and supply-chain scans are run when configured; findings are reviewed for actual impact.
- [ ] Pull-request workflows remain least-privilege and cannot access unsafe production credentials.
- [ ] Evidence and reports redact sensitive values; production security changes require separate approval.

## Performance and SEO evidence
- [ ] Large images and media under `public/landing-pages/` use intentional dimensions, formats, loading priorities and transfer budgets.
- [ ] Production-build Web Vitals, bundle/media size and main-thread/WebGL baselines are measured for affected journeys when tooling exists.
- [ ] Lab, field and source-inspection results are distinguished; no universal budget is invented without owner agreement.
- [ ] Lighthouse CI audits the production build on mobile and desktop with three runs per viewport; initial budgets are advisory until repeatable results justify enforcing them.
- [ ] Title/description, canonical policy, social metadata, robots/sitemap, structured event data and link health are checked as applicable.
- [ ] Mobile, low-end/reduced-motion and Memories WebGL fallback risks are recorded.

## Observability and release evidence
- [ ] Availability, errors, failed requests/assets, latency and Web Vitals signals have a configured or explicitly planned owner.
- [ ] Alerts, when present, include a threshold, destination and runbook action; planned monitoring is not described as configured.
- [ ] Preview/staging smoke evidence identifies the exact production artifact and configuration differences.
- [ ] Release owner, artifact/version, rollback target, rollback trigger and post-deploy observation window are known.
- [ ] Production mutation, promotion and rollback happen only with explicit approval.

## Release gate
- [ ] Production build verified.
- [ ] CI checks green and reviewed.
- [ ] Testing, security, performance/SEO and observability/release evidence is `Pass` or explicitly accepted as a documented gap.
- [ ] Event facts confirmed by an owner.
- [ ] Human reviewer approves release.
- [ ] Rollback commit/version and deployment owner are known.
- [ ] Post-deploy smoke test: homepage, CTA, FAQ, contact and brochure.

## AI in CI policy
Keep AI review advisory until it has been evaluated against actual bugs. AI must not be allowed to auto-merge, deploy, approve its own changes, or run untrusted PR code with privileged secrets. Deterministic checks remain required.
