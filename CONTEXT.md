# Cali76 Compact Bass Presets

A browser app for browsing and authoring Origin Effects Cali76 Compact Bass compressor presets. It is not an audio simulator.

## Language

**Preset**:
A named snapshot of all six Cali76 Compact Bass knob settings, plus optional catalog metadata (category, bass type, description, EQ tips). A Preset always includes a name and all six knobs.
_Avoid_: Patch, program, simulation, session

**Factory Preset**:
A built-in Preset shipped with the app. Read-only; the user duplicates it to make a User Preset.
_Avoid_: Default preset, system preset, template (unless talking about the duplicate action)

**User Preset**:
A Preset created or duplicated by the user, stored on the device and included in export/import.
_Avoid_: Custom preset, my preset

**Knob Setting**:
One control on the pedal faceplate (DRY, OUT, IN, RATIO, ATT/REL, HPF) and its value.
_Avoid_: Parameter (when talking to users), DSP mapping

**Clock Position**:
The canonical value of a Knob Setting, written like `"10:30"` or `"2:00"`, between `"7:00"` (min) and `"5:00"` (max), matching how players share Cali76 settings.
_Avoid_: Percent, 0–10, normalized float (as the user-facing language)

**Faceplate**:
The on-screen Cali76 Compact Bass control layout used to view and edit the six Knob Settings of the current working set.
_Avoid_: Dashboard, mixer, form (as the primary editor metaphor)

**Working Set**:
The name and six Clock Positions currently loaded on the Faceplate. It may match a saved Preset, or be unsaved (e.g. after a share URL, a new preset, or unsaved edits).
_Avoid_: Draft, session, clipboard
