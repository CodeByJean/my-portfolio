# VETA — Project Agent Instructions

Lightweight framework (**Verified Essential Token Architecture**). Boot fast; load deeper docs only on demand.

## 1. Zero-Ceremony Gate
- **1–2 files** (no contract/architecture change): implement directly, 0 spec files.
- **3+ files** or contract/architecture/integration changes: load skill `veta` (`.agents/skills/veta/SKILL.md`) and write a Micro-Spec (`<= 50` lines) in `.veta/specs/<slug>.md`.

## 2. Lazy Context Protocol
- Read `.veta/memory/00-state.md` first.
- Load `.veta/memory/01-architecture.md`, `decisions/*`, or `learnings/*` **only when relevant** to the task.

## 3. Non-Negotiable Rules
- **Engineering & UI**: semantic HTML/CSS, minimal client JS, responsive (`375px`, `768px`, `1280px+`), WCAG AA+ (`:focus-visible`, touch targets `>= 44px`, `prefers-reduced-motion`), and full `ES`/`EN` parity in `src/data/content.ts`.
- **Security & NDA**: never expose private client repos, internal codenames, or secrets; use functional domain terms and `${ENV_VAR}` placeholders.
- **Verification & Harvest**: run `npm run veta:check` and `npm run build` before committing. For `3+` file milestones, run isolated QA via subagent and update `.veta/memory/00-state.md`.
