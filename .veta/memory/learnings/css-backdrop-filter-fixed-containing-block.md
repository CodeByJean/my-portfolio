---
type: learning
date: 2026-12-03
tags: [css, mobile, bugfix]
---

# Learning: `backdrop-filter` Breaks `position: fixed` Descendants

## Symptom
On mobile (`<= 768px`), `.mobile-drawer` (`position: fixed; top: 64px; bottom: 0;`) was clipped to the 64px height of `<header class="navbar">`.

## Root Cause
`backdrop-filter: blur(14px)` on `.navbar` creates a CSS containing block, trapping `position: fixed` children inside the header box instead of the viewport.

## Fix & Preventive Rule
Move `.mobile-drawer` outside `</header>` as a direct sibling in `src/components/Navbar.astro` and size it with `height: calc(100dvh - var(--nav-height))`. Never nest `position: fixed` overlays inside `backdrop-filter` or `transform` containers.

## Links
- [[01-architecture]]
