# Security and privacy baseline

## Non-negotiable controls

- Enforce authentication and authorisation in every route handler and server action.
- Apply organisation membership checks and PostgreSQL row-level security to tenant-owned data.
- Use least-privilege roles and require MFA for platform administrators.
- Store secrets outside source control; encrypt provider credentials using a managed key or secrets service.
- Validate all external input and verify webhook signatures, timestamps and replay protection.
- Rate-limit authentication, invitation, administrative and integration endpoints.
- Keep private assets private and authorise every object access.
- Log privileged actions without logging passwords, tokens, full payment credentials or unnecessary personal data.
- Maintain tested backup and restore procedures.

## Political and personal data

Do not build covert individual political-opinion profiling or sensitive personal-data targeting. Prefer regional planning and aggregate reporting. Collect only data necessary for an explicit purpose, document retention, provide appropriate notices and support applicable data-subject rights.

Before production use in Kenya, obtain a documented assessment of controller/processor registration obligations, lawful basis, data protection impact assessment requirements, cross-border transfers, electoral requirements and advertising disclosures. This document is an engineering baseline, not legal advice.

## Incident handling

Maintain a private vulnerability-reporting route, triage process, credential-rotation procedure, containment plan and breach-notification assessment workflow. Never publish live personal or campaign data in issues or test fixtures.
