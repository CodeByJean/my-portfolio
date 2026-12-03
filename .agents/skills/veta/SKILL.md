---
name: veta
description: "Run the VETA lightweight agentic workflow: zero-ceremony gate, <=50-line micro-specs, isolated QA subagent review, deterministic token/graph check, and Obsidian memory harvest."
---

# VETA Workflow Skill

Keep context lean, execution fast, and verification independent.

## Step 1 — Zero-Ceremony Gate
- **Small change (`1–2` files, no contract/architecture change)**: skip spec creation; execute directly and run `npm run veta:check` + `npm run build`.
- **Milestone (`3+` files or contract/architecture/integration change)**:
  1. Read `.veta/memory/01-architecture.md` (and only relevant ADRs/learnings).
  2. Create `.veta/specs/<slug>.md` from `.veta/templates/spec.md`. Keep it **strictly `<= 50` lines**.

## Step 2 — Build & Organic Shifts
- Implement the change following `AGENTS.md` rules (`ES`/`EN` parity, WCAG AA+, NDA compliance).
- If implementation reveals a constraint or better design, update `## 3. Organic Shifts` in the active Micro-Spec before continuing.

## Step 3 — Isolated QA (Bias-Free Verification)
Do not self-certify multi-file work in the same context:
1. Launch a separate read-only subagent (`research` or equivalent) passing **only**:
   - The active Micro-Spec path (`.veta/specs/<slug>.md`).
   - The list of modified file paths.
   - Ask it to verify: acceptance criteria, responsive breakpoints (`375px`, `768px`, `1280px+`), WCAG AA+ (`:focus-visible`, `>= 44px` targets, `prefers-reduced-motion`), ES/EN parity, and NDA rules.
2. Fix any gaps reported before proceeding.

## Step 4 — Check & Harvest
1. Remove the completed `.veta/specs/<slug>.md` (specs are transient; permanent knowledge lives in `.veta/memory/`).
2. Update `.veta/memory/00-state.md` (`updated: YYYY-MM-DD` and latest milestone), keeping it concise (`AGENTS.md` + `00-state.md` combined `<= 800` tokens).
3. Add an ADR (`.veta/memory/decisions/`) or Learning (`.veta/memory/learnings/`) **only if** it holds lasting value for human teammates.
4. Run `npm run veta:check` and `npm run build` — both must exit `0`.
