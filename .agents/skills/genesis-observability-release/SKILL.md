---
name: genesis-observability-release
description: Define, implement, or audit GenesisWebsite2026 production signals, error and Web Vitals reporting, health checks, staging evidence, release promotion, rollback, post-deploy smoke tests, ownership, and incident runbooks. Do not invoke deployments without explicit approval.
---

# Genesis Observability and Release

## Scope and authority

Use this skill when preparing production monitoring or a release. It distinguishes what is planned, configured, tested, and observed. The main agent or designated human owns release decisions; `genesis-production-review` consumes the evidence read-only.

Never deploy, promote, roll back, change DNS, alter monitoring accounts, create alerts, or access production secrets without explicit authorization. A request to review readiness is not authorization to mutate production.

## Workflow

1. Read `AGENTS.md`, `docs/project/ARCHITECTURE.md`, `docs/project/QUALITY_GATES.md`, the deployment configuration available in scope, and the affected user journeys.
2. Define service expectations and ownership for the public homepage and brochure route. Identify release owner, escalation path, critical journeys, dependencies, and acceptable recovery behavior.
3. Specify useful signals: availability/status, client and server errors, failed assets/requests, latency, traffic, Core Web Vitals, and resource/cost signals relevant to the hosting model. Every alert needs a threshold, destination, owner, and runbook action; avoid noisy alerts without a response.
4. Verify staging or preview behavior with the production artifact where possible. Record configuration differences and run critical smoke tests using synthetic data without external side effects.
5. Before an authorized release, identify the exact artifact/version, promotion method, rollback target and owner, rollback trigger, and post-deploy verification window. Test the rollback procedure in a safe environment when feasible.
6. After an authorized release, verify homepage, navigation/CTA, FAQ, contact, assets, and `/brochure`; inspect error and performance signals. Record the decision to continue, mitigate, or roll back.

## Evidence contract

For each capability record `result` as `Pass`, `Fail`, `Not run`, or `Not applicable`, plus `maturity` as `Planned`, `Configured`, `Tested`, or `Observed` when the capability applies. Add the environment, artifact/version, signal or command, evidence location, date, and owner. `Planned` or configured-but-untested capability never maps to `Pass`; never describe planned monitoring or rollback as operational.

## Definition of done

- Critical journeys, service signals, and accountable owners are named.
- Release and rollback targets are exact and recoverable.
- Post-deploy checks and their observation window are defined.
- Monitoring evidence distinguishes lab/preview from production observations.
- Any production mutation was separately and explicitly authorized.
