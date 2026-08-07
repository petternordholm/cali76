# Cali76 Compact Bass Presets — Spec

Browser app for browsing and authoring Origin Effects Cali76 Compact Bass compressor presets. It is **not** an audio simulator: no Web Audio DSP, sample playback, meters, or live input.

Domain language: see [`CONTEXT.md`](./CONTEXT.md).

## 1. Technical stack

- **App:** Vite + Vue 3 + TypeScript SPA
- **Styling:** Tailwind CSS — minimal chrome; the Faceplate carries the visual focus (not a dark DAW dashboard)
- **Persistence:** Browser local storage (e.g. `localStorage` or IndexedDB) for User Presets
- **No backend** in v1

## 2. Core UX

### Layout

- **Desktop:** Split view — Preset library + Faceplate + Why always visible
- **Mobile:** Pedal-first — large Faceplate with preset browsing under it (← / → carousel); Why omitted; New/Save in a bottom strip (Save only when creating or there is something to save)

### Faceplate

Realistic, responsive Cali76 Compact Bass control layout. Physical knob order:

```
+------------------------------------------+
|                 CALI76                   |
|              COMPACT BASS                |
|                                          |
|    [ DRY ]       [ OUT ]       [ IN ]    |
|   (7:00-5:00)   (7:00-5:00)  (7:00-5:00) |
|                                          |
|   [ RATIO ]    [ ATT/REL ]     [ HPF ]   |
|   (7:00-5:00)   (7:00-5:00)  (7:00-5:00) |
|                                          |
+------------------------------------------+
```

(No footswitch / bypass UI in v1.)

### Knob interaction

- Custom rotatable knob (SVG/Canvas or CSS)
- Vertical drag, scroll wheel, and direct clock-position click
- Precise clock overlay on hover/drag (e.g. `10:30`, `2:00`)

### ATT/REL (display semantics only)

Document dual-mode behavior in UI copy / help where useful; values remain Clock Positions:

- **CCW (7:00–11:59):** Fast attack / slow release (spongy / smooth)
- **12:00:** Balanced
- **CW (12:01–5:00):** Slow attack / fast release (percussive / punchy)

### Working Set

The Faceplate always shows a **Working Set**: a name plus six Clock Positions. It may be:

- Loaded from a Factory or User Preset
- Created new (all knobs at `12:00`, empty name)
- Opened from a share URL (unsaved until Save)
- Edited with unsaved changes

Saving a Working Set with a non-empty name creates or updates a **User Preset**.

## 3. Preset model

```ts
export type ClockPosition = string // e.g. "7:00" … "12:00" … "5:00"

export interface Cali76Preset {
  id: string
  name: string
  category?: 'Motown/Vintage' | 'Slap/Funk' | 'Modern/Rock' | 'Fingerstyle' | 'Experimental'
  bassType?: 'P-Bass (Flats)' | 'StingRay (Rounds)' | 'Jazz Bass' | 'Active/5-String' | 'Any'
  description?: string
  settings: {
    dry: ClockPosition
    out: ClockPosition
    inKnob: ClockPosition
    ratio: ClockPosition
    attRel: ClockPosition
    hpf: ClockPosition
  }
  eqTips?: string
  origin: 'factory' | 'user'
}
```

### Rules

- **Canonical knob values:** Clock Positions (`"7:00"` min → `"5:00"` max)
- **Required to save a User Preset:** `name` + all six settings
- **Optional on create:** category, bassType, description, eqTips
- **Factory Presets:** read-only; user **duplicates** to get an editable User Preset
- **Library filters:** none in v1 (list is short)

### Factory Presets

Ship these eight as read-only. The first two match Origin Effects’ Getting Started sample settings (clocks read from the official diagrams); the rest are educational starting points for sharing:

| Name                       | Category       | Bass type         | dry   | out   | in    | ratio | att/rel | hpf   |
| -------------------------- | -------------- | ----------------- | ----- | ----- | ----- | ----- | ------- | ----- |
| Dynamic Control            | Fingerstyle    | Any               | 7:00  | 2:00  | 10:30 | 3:00  | 10:30   | 10:30 |
| Percussive & Lively        | Slap/Funk      | Any               | 7:00  | 12:00 | 1:00  | 7:00  | 5:00    | 5:00  |
| Jamerson Motown Classic    | Motown/Vintage | P-Bass (Flats)    | 2:00  | 12:00 | 1:00  | 10:00 | 9:00    | 10:00 |
| Thunder Thumbs Slap        | Slap/Funk      | StingRay (Rounds) | 10:00 | 1:00  | 2:00  | 2:00  | 3:00    | 2:00  |
| Jaco Bridge-Pickup Growl   | Fingerstyle    | Jazz Bass         | 11:00 | 12:00 | 1:00  | 12:00 | 1:00    | 12:00 |
| Modern High-Gain Rock Pick | Modern/Rock    | Any               | 9:00  | 1:00  | 3:00  | 3:00  | 2:00    | 1:00  |
| Reggae / Dub Deep Sub      | Motown/Vintage | P-Bass (Flats)    | 1:00  | 11:00 | 12:00 | 10:00 | 10:00   | 9:00  |
| Studio Clean Leveling      | Fingerstyle    | Any               | 12:00 | 12:00 | 12:00 | 11:00 | 12:00   | 11:00 |

Each should include a short `description` (and optional `eqTips`) in seed data.

### New Preset

- All six knobs at `12:00`
- Empty name until the user provides one
- Save disabled until name is non-empty

## 4. Persistence & interchange

### Local

User Presets persist in the browser on that device. Factory Presets ship in the app bundle.

### JSON import / export

- Export: User Presets as JSON (Factory excluded or clearly marked — export is for user data)
- Import: **always add as new** (new ids; on name clash append a suffix such as `Copy`, `Copy 2`). Never silently overwrite.

### Copy

One-click copy of the Working Set as human-readable text and/or JSON (six clocks + name).

### Shareable URL

Encode **name + six Clock Positions** in the URL (hash or query). Opening the link loads an **unsaved Working Set**; user must Save to store a User Preset.

## 5. Out of scope (v1)

- Web Audio / DSP / sample loops / file upload / mic input
- Gain-reduction / VU meter
- Footswitch bypass and A/B compare
- AI preset generator (nice-to-have later)
- Accounts, sync, or any backend
- Library search/filter chips
- React (or other non-Vue) UI framework

## 6. Later (optional)

- AI natural-language → Clock Positions (user API key + offline heuristic fallback)
- Search / category filters when the library grows
- Live instrument input or audition only if product goals change
