# VETA — Verified Essential Token Architecture

> *"La veta pura, sin roca muerta."*

**VETA** es un marco ligero para desarrollo asistido por agentes de IA. Nace para resolver el mayor problema de frameworks pesados (como BMAD o spec-kit): **desperdiciar ventana de contexto y frenar al equipo con burocracia**.

## Los 4 Diferenciales de VETA

1. **Presupuesto duro de arranque (`<= 800` tokens)**: `AGENTS.md` + `00-state.md` arrancan en ~500–700 tokens. Arquitectura, ADRs y aprendizajes se cargan *bajo demanda* (*lazy loading*).
2. **Compuerta Cero Ceremonia (`<= 50` líneas)**: cambios de 1–2 archivos se ejecutan directo. Solo cambios de 3+ archivos o estructurales crean una Micro-Spec viva (`<= 50` líneas).
3. **QA Aislado + Verificación Determinista**: el mismo agente que escribe código no audita a ciegas; QA corre en un subagente limpio y `npm run veta:check` valida tokens, links de Obsidian y frescura de memoria.
4. **Vault Humano en Obsidian (`.veta/memory/`)**: diseñado primero para que humanos (onboarding, Tech Leads) naveguen decisiones (`ADRs`) y aprendizajes reales, sin basura generada por LLM.

## Estructura

```text
AGENTS.md                  # Punto de entrada universal (<= 1700 chars)
.veta/
├── bin/veta.mjs           # Validador determinista (npm run veta:check)
├── memory/                # Vault de Obsidian (00-state, 01-architecture, decisions/, learnings/)
├── specs/                 # Micro-Specs activas (<= 50 líneas cada una)
├── templates/             # spec.md y adr.md
└── mcp/                   # Catálogo agnóstico de servidores MCP
```

## Cómo replicar VETA en otro repositorio

1. Copia `AGENTS.md`, `.veta/` y `.agents/skills/veta/` al nuevo repositorio.
2. Adapta `.veta/memory/00-state.md` y `01-architecture.md` al nuevo proyecto.
3. Agrega `"veta:check": "node .veta/bin/veta.mjs check"` en `package.json`.
