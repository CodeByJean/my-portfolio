---
type: adr
id: ADR-001
status: accepted
date: 2026-12-03
tags: [architecture, astro, performance]
---

# ADR-001: Pure Astro 5 Migration (Zero React Runtime)

## Context
The initial portfolio hydrated 7 React islands (`client:load`), bundled `framer-motion` only for background shapes, and blocked initial paint with an artificial 500ms `LoadingOverlay` (900ms on language switch).

## Decision
Rebuild in pure Astro 5 SSG with static `/`, `/en/` i18n routes and tiny native `<script>` tags for drawer, project filters, scroll-spy, and copy-email.

## Trade-offs
- **Gained**: ~1s static builds, instant LCP, native bilingual SEO (`hreflang`, `<html lang>`), minimal client JS.
- **Accepted cost**: If complex stateful widgets are needed later, a single scoped island can be added with `client:visible`.

## Links
- [[01-architecture]]
