# Security Hardening Workflow

Routine process to keep the product secure across the stack.

## 1. Inventory & Prioritize
- Export dependency manifests (`package.json`, `package-lock.json`, infrastructure IaC) and scan for CVEs.
- Review third-party service access and OAuth applications for least privilege.
- Map data flows touching sensitive scopes (auth, payments, PII).

## 2. Patch & Upgrade
- Batch dependency updates with automation (Renovate, Dependabot) and group by risk.
- Run regression suites and smoke tests after upgrades.
- Document API or SDK changes that require code adjustments.

## 3. Harden Runtime
- Enable HTTPS-only cookies, CSP headers, and HSTS across frontend deployments.
- Rotate secrets and tokens; store them via secrets manager with audit logging.
- Apply rate limiting and input validation at backend gateways.

## 4. Validate Controls
- Execute OWASP ZAP or Burp Suite scans via CI.
- Run targeted penetration tests on new surfaces.
- Verify logging covers auth events, data exports, and admin actions.

## 5. Educate & Document
- Update security playbooks and onboarding docs in `docs/security/`.
- Share findings and remediation status with engineering leadership.
- Schedule follow-up tasks for medium/low risk items to avoid drift.
