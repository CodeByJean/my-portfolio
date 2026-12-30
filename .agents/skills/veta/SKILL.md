---
name: veta
description: "VETA workflow: ask before assuming, short specs for important changes, isolated QA, executable check and change history."
---

# VETA Workflow

## 1. Size and questions
Decide the size: Direct (clear, low-risk) or Spec (contracts, data, permissions, security, architecture, integrations, important changes).
Ask the user before coding when the answer would change behavior, scope or size. Ask only what the project cannot answer, all at once, and wait. Never invent requirements. Clear tasks need no questions.

Direct: implement and run `npm run veta:check`. Stop here.

## 2. Spec
Create `.veta/specs/<slug>.md` from `.veta/templates/spec.md` (`<= 50` lines), recording the user's answers. Read architecture and decisions only if relevant.

## 3. Build
Follow `AGENTS.md` and any matching `veta-*` skill. Record changes in the spec. If a new doubt changes the result, ask.

## 4. QA
Use a read-only subagent (or a fresh conversation). Give it the spec, `AGENTS.md`, modified paths and diff. It reviews code against the criteria and runs no commands. Fix the gaps.

## 5. Close
1. Run `npm run veta:check`; it must exit `0`. Never remove tests or raise limits to pass.
2. Under `## Result` write what was done, the QA outcome and the check outcome.
3. Move the spec to `.veta/history/YYYY-MM-DD-<slug>.md`. Do not delete it.
4. Update `.veta/memory/00-state.md` (date and latest milestone, replacing the old one). Add an ADR or Learning only if it has lasting value.
5. Run `npm run veta:check` again.
