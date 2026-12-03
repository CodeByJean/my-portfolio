---
type: adr
id: ADR-002
status: accepted
date: 2026-12-03
tags: [ethics, nda, portfolio]
---

# ADR-002: NDA Ethics & Architecture-First Case Studies

## Context
The previous portfolio linked private corporate client repositories (GSK), repeated placeholder logos, and kept dead production URLs. Current Sonda (SII — GESPAD) work also involves confidential institutional integrations.

## Decision
Remove private client repo links (`Private code · NDA`), remove dead campaign links (`Completed campaign`), and represent **GESPAD** and **GSK** through custom SVG architecture diagrams using non-confidential domain terms.

## Trade-offs
- **Gained**: Senior/Lead credibility, zero broken links, strict NDA compliance.
- **Accepted cost**: Case studies are maintained manually in `src/data/content.ts`.

## Links
- [[01-architecture]]
