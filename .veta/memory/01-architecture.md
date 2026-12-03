---
type: architecture
updated: 2026-12-03
tags: [architecture, astro, i18n, ci]
---

# System Architecture

Links: [[00-state]] | [[ADR-001-pure-astro-zero-react]] | [[ADR-002-nda-ethics-and-case-studies]]

## Stack & Key Modules
- **Astro 5 SSG**: static pages at `src/pages/index.astro` (ES) and `src/pages/en/index.astro` (EN).
- **Single Content Source**: `src/data/content.ts` holds strictly typed ES/EN copy, case studies, leadership pillars, and timeline.
- **Design System**: `src/styles/global.css` (OLED Dark `#090d16`, `Space Grotesk` + `DM Sans` + `JetBrains Mono`, breakpoints `960/768/640/480/359px`).
- **Base Path Safety**: `src/utils/url.ts` (`withBase()`, `absoluteUrl()`) ensures links/assets work at both `/` and `/my-portfolio/`.

## CI/CD Constraints
- `.github/workflows/astro.yml` asserts that all 5 `.webp` files in `public/images/screenshots/` exist in `dist/images/screenshots/` after build. Do not delete them without updating the workflow.
- Known UI pitfall: [[css-backdrop-filter-fixed-containing-block]].
