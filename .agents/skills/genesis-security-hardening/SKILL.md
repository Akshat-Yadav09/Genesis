---
name: genesis-security-hardening
description: Threat-model, implement, or verify security controls for GenesisWebsite2026, including Next.js routes, headers and CSP, external content, secrets, dependencies, CI supply chain, privacy, and abuse resistance. Do not use for generic code review without a security scope.
---

# Genesis Security Hardening

## Scope and authority

Use this skill for security-focused changes or release evidence. It supplies findings to `genesis-production-review`; the reviewer must not treat this skill's checklist as proof without actual command output or configuration evidence.

Never expose secrets in prompts, logs, patches, or reports. Do not rotate credentials, change production security controls, deploy, or run intrusive tests against a live service without explicit authorization.

## Workflow

1. Read `AGENTS.md`, `docs/project/ARCHITECTURE.md`, `docs/project/QUALITY_GATES.md`, the affected files, and relevant installed Next.js documentation before changing framework configuration.
2. Map assets, data, and trust boundaries. For Genesis, assess `/brochure`, public assets, external links and embeds, contact/social destinations, client audio, cache/service-worker cleanup, environment variables, dependencies, and GitHub Actions.
3. Create a lightweight threat model: protected asset, entry point, attacker capability, plausible abuse, impact, existing control, and smallest mitigation. Use current OWASP guidance as a verification aid, not as a substitute for repository inspection.
4. Verify input/output handling, safe URLs, iframe/embed restrictions, CSP compatibility, relevant response headers, MIME/content-disposition behavior, secret exposure, dependency advisories, lockfile integrity, and least-privilege workflow permissions.
5. When tooling exists, run appropriate secret, dependency, static, or dynamic checks. Review findings for exploitability and project context; do not equate scanner output with confirmed vulnerability.
6. Verify the implemented control with a concrete request, response header, test, or command. Document intentionally accepted residual risk and its owner.

## Evidence contract

For each finding report severity, asset/entry point, file or configuration, impact, reproduction or evidence, remediation, status, environment/date, and residual risk. Redact sensitive values. Mark unavailable scans and unverified production configuration as coverage gaps.

## Definition of done

- The changed trust boundaries and abuse cases were considered.
- Security claims are backed by inspected configuration or executed checks.
- Dependencies and advisories are assessed by impact, not version guesswork.
- No secrets or privileged output are stored in the repository.
- Production mutations and offensive testing remain explicitly authorized operations.
