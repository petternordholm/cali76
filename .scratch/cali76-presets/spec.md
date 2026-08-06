# Cali76 Compact Bass Presets (v1)

Status: ready-for-agent

## Problem Statement

Bass players share and collect Cali76 Compact Bass compressor settings as clock positions, but there is no simple browser tool to browse a starter library, dial knobs on a familiar Faceplate, save personal presets on-device, and share them as text or a link — without turning the app into an audio simulator.

## Solution

A Vite + Vue 3 + TypeScript SPA where the user browses Factory Presets and User Presets, edits a Working Set on a Faceplate using Clock Positions, saves User Presets locally, and can duplicate, export/import JSON, copy settings, and open share URLs. Domain terms follow `CONTEXT.md`. Stack decision: `docs/adr/0001-vue-spa.md`.

## User Stories

1. As a bassist, I want to open the app in a browser with no account, so that I can use it immediately on this device.
2. As a bassist, I want to see a library of Factory Presets, so that I have useful starting points without creating everything from scratch.
3. As a bassist, I want Factory Presets to be clearly read-only, so that I do not accidentally destroy the shipped library.
4. As a bassist, I want to select a Factory Preset and see its six knobs on the Faceplate, so that I understand the settings visually.
5. As a bassist, I want to see the Preset name on or near the Faceplate as part of the Working Set, so that I know what I am looking at.
6. As a bassist, I want optional catalog metadata (category, bass type, description, EQ tips) shown when present, so that I understand when a preset is meant to be used.
7. As a bassist, I want a desktop split view with library and Faceplate together, so that I can browse and edit without switching context.
8. As a bassist on a phone, I want a stacked layout for library and Faceplate, so that the UI remains usable on a small screen.
9. As a bassist, I want the Faceplate knob order to match the physical Cali76 Compact Bass (DRY, OUT, IN / RATIO, ATT/REL, HPF), so that muscle memory transfers.
10. As a bassist, I want to turn a knob by vertical drag, so that I can adjust settings with a pointer.
11. As a bassist, I want to adjust a knob with the scroll wheel, so that I can fine-tune quickly.
12. As a bassist, I want to click a clock position on a knob, so that I can jump to a known setting.
13. As a bassist, I want a clock overlay while hovering or dragging (e.g. `10:30`), so that I can read precise Clock Positions.
14. As a bassist, I want all Knob Settings stored and shown as Clock Positions between `7:00` and `5:00`, so that values match how players share Cali76 settings.
15. As a bassist, I want brief UI help for ATT/REL dual-mode behavior (CCW spongy vs CW punchy), so that I understand that knob without audio.
16. As a bassist, I want to create a new Working Set with all knobs at `12:00` and an empty name, so that I can author a Preset from a neutral start.
17. As a bassist, I want Save disabled until the Working Set has a non-empty name, so that I cannot create nameless User Presets.
18. As a bassist, I want to save a Working Set as a User Preset with name plus six knobs only required, so that creating stays fast.
19. As a bassist, I want optional fields (category, bass type, description, EQ tips) when saving or editing, so that I can enrich presets when I care.
20. As a bassist, I want my User Presets to persist in the browser on this device, so that they survive refresh.
21. As a bassist, I want to load a User Preset onto the Faceplate, so that I can revisit and tweak it.
22. As a bassist, I want to update an existing User Preset by saving over it when editing that preset, so that I can iterate.
23. As a bassist, I want to duplicate a Factory Preset into a User Preset, so that I can customize without altering the original.
24. As a bassist, I want to duplicate a User Preset, so that I can branch a variant.
25. As a bassist, I want to delete a User Preset, so that I can remove presets I no longer need.
26. As a bassist, I want to be prevented from deleting Factory Presets, so that the shipped library stays intact.
27. As a bassist, I want an unsaved indicator when the Working Set differs from the last loaded/saved Preset or came from a share link, so that I know I may lose edits.
28. As a bassist, I want to export my User Presets as JSON, so that I can back them up or move them.
29. As a bassist, I want export to exclude Factory Presets (or not treat them as my backup), so that backups are about my data.
30. As a bassist, I want to import a JSON file of presets, so that I can restore or receive presets from elsewhere.
31. As a bassist, I want import to always add presets as new (new ids), so that import never silently overwrites existing User Presets.
32. As a bassist, I want name clashes on import to get a suffix like `Copy` / `Copy 2`, so that names stay unique and readable.
33. As a bassist, I want to copy the Working Set as human-readable text, so that I can paste settings into a forum or chat.
34. As a bassist, I want to copy the Working Set as JSON, so that I can paste structured settings elsewhere.
35. As a bassist, I want a shareable URL that encodes name plus six Clock Positions, so that I can send a setup to someone else.
36. As a bassist, I want opening a share URL to load an unsaved Working Set (not auto-save), so that shared links do not pollute my library until I choose Save.
37. As a bassist, I want invalid share URLs or invalid Clock Positions to be rejected or repaired safely, so that the app does not corrupt the Working Set.
38. As a bassist, I want the six Factory Presets named in the product spec (Jamerson Motown Classic, Thunder Thumbs Slap, Jaco Bridge-Pickup Growl, Modern High-Gain Rock Pick, Reggae / Dub Deep Sub, Studio Clean Leveling) with seed Clock Positions and short descriptions, so that the library feels complete on first open.
39. As a bassist, I want minimal chrome around the Faceplate (not a dense DAW dashboard), so that the pedal layout stays the focus.
40. As a bassist, I want the app to work without network calls for core features, so that browsing and authoring work offline after load.
41. As a developer agent, I want a single Preset Workspace module as the test seam, so that product rules are verified without coupling tests to Vue components or storage internals.
42. As a bassist, I do not want library search or filter chips in v1, so that the UI stays simple while the list is short.
43. As a bassist, I do not want audio playback, DSP, meters, footswitch, or A/B compare in v1, so that the app stays a preset tool.
44. As a bassist, I do not want AI preset generation in v1, so that delivery is not blocked on LLM integration.

## Implementation Decisions

- Greenfield Vue 3 + Vite + TypeScript SPA; Tailwind for styling with minimal chrome; Faceplate is the visual focus (`docs/adr/0001-vue-spa.md`).
- One primary application module: **Preset Workspace**. It owns Factory Presets, User Presets, the Working Set, save/duplicate/delete rules, import/export rules, share URL encode/decode, and Clock Position validation. Vue views, browser storage, clipboard, and `location` are adapters outside this seam.
- Prefer a single injectable/replaceable persistence port on the Workspace (in-memory for tests; `localStorage` or IndexedDB in the browser) rather than testing storage APIs directly.
- Preset shape aligns with the product model: `id`, `name`, optional catalog metadata, `settings` of six Clock Positions (`dry`, `out`, `inKnob`, `ratio`, `attRel`, `hpf`), optional `eqTips`, and `origin: 'factory' | 'user'`.
- Clock Position is the canonical user-facing value language (`7:00` … `5:00`). Internal normalization (e.g. angle or 0–1) may exist only behind the Workspace/Faceplate boundary and must not leak into share URLs, copy payloads, or persisted User Preset JSON as the source of truth.
- New Working Set: all six knobs `12:00`, empty name; Save requires non-empty name.
- Factory Presets are bundled seed data, read-only; edits require duplicate → User Preset.
- Import always assigns new ids; on name collision with an existing User Preset name, append `Copy`, `Copy 2`, …
- Share URL encodes name + six Clock Positions only; load → unsaved Working Set.
- Export User Presets only (Factory not part of user backup).
- No library filters/search in v1.
- No backend, auth, or sync in v1.
- Root product docs `SPEC.md` / `CONTEXT.md` remain the narrative source; this issue-tracker spec is the AFK implementation brief.

## Testing Decisions

- Good tests assert **external behavior of the Preset Workspace** (and its persistence port), not Vue component internals, DOM structure, or Tailwind classes.
- Prefer the highest seam: drive the Workspace with an in-memory store; assert library contents, Working Set transitions, save/duplicate/delete permissions, import merge behavior, share round-trips, and validation errors.
- Do not require Web Audio, network, or real clipboard/URL in unit tests; fake those at the adapter boundary if UI smoke tests are added later.
- Prior art: none in-repo yet (greenfield). Establish Workspace tests as the first automated suite; add sparse UI tests only if Faceplate interaction cannot be covered via Workspace state + thin component tests.
- Factory seed content: assert the six expected names exist and are `origin: 'factory'`; exact educational clock values may be asserted from seed constants so accidental edits are caught.

## Out of Scope

- Web Audio DSP, sample loops, file audio upload, mic/interface input
- Gain-reduction / VU metering
- Footswitch bypass and A/B compare
- AI natural-language preset generator
- Accounts, cloud sync, multi-device backend
- Library search and category/bass-type filter chips
- React or non-Vue UI frameworks
- Official Origin Effects endorsement or claiming factory sonic accuracy (clocks are educational sharing aids)

## Further Notes

- Glossary: `CONTEXT.md`. Product narrative: repo-root `SPEC.md`.
- ATT/REL dual-mode is documentation/UX semantics only in v1 (no DSP).
- Factory Clock Positions in `SPEC.md` are starting points, not official Origin programs; refine later without changing Workspace behavior.
- Optional later: AI generator, filters, audition — only if product goals change.
