# 01 — Browse Factory Presets on the Faceplate

**What to build:** A runnable Vue SPA where the user sees the six Factory Presets in a library, selects one, and views its Working Set on a Faceplate (correct physical knob order and Clock Positions). Desktop shows library + Faceplate side by side; mobile stacks them. Preset Workspace owns factory seed data and load-into-Working-Set behavior, covered by tests at that seam.

**Blocked by:** None — can start immediately

**Status:** ready-for-human

- [x] Vite + Vue 3 + TypeScript + Tailwind SPA boots locally
- [x] Six Factory Presets appear in the library with names from the product spec
- [x] Selecting a Factory Preset loads its name and six Clock Positions onto the Faceplate
- [x] Faceplate knob order matches DRY, OUT, IN / RATIO, ATT/REL, HPF
- [x] Desktop split view and mobile stacked layout work
- [x] Factory Presets are visibly read-only (no delete/edit of factory entries)
- [x] Preset Workspace tests cover factory seed presence and load into Working Set
