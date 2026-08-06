# 02 — Edit Working Set (knobs + New)

**What to build:** The user can change the Working Set by interacting with Faceplate knobs (vertical drag, scroll wheel, click-to-clock) with a clock overlay on hover/drag; start a New Preset (all knobs at 12:00, empty name); edit the name; see an unsaved indicator; and get brief ATT/REL dual-mode help. Workspace rules for edits and new Working Sets are tested at the Preset Workspace seam.

**Blocked by:** 01 — Browse Factory Presets on the Faceplate

**Status:** ready-for-agent

- [ ] Each knob updates its Clock Position via vertical drag, scroll wheel, and click-to-clock
- [ ] Clock overlay shows the precise position during hover/drag
- [ ] New Preset resets Working Set to empty name and all knobs at 12:00
- [ ] User can edit the Working Set name
- [ ] Unsaved indicator appears when the Working Set differs from the last loaded Preset or after New
- [ ] ATT/REL dual-mode behavior is explained in brief UI help
- [ ] Preset Workspace tests cover Working Set edits and New Preset defaults
