# 03 — User Presets: save, duplicate, delete, persist

**What to build:** The user can save the Working Set as a User Preset (name required), update an existing User Preset, duplicate Factory or User Presets into editable User Presets, delete User Presets only, optionally set catalog metadata, and keep User Presets across refresh via browser persistence. All rules live in Preset Workspace behind a replaceable persistence port.

**Blocked by:** 02 — Edit Working Set (knobs + New)

**Status:** ready-for-agent

- [x] Save is disabled until the Working Set has a non-empty name
- [x] Saving creates or updates a User Preset with name + six Clock Positions (metadata optional)
- [x] Duplicating a Factory or User Preset creates a new User Preset the user can edit
- [x] User can delete User Presets; Factory Presets cannot be deleted
- [x] User Presets survive a full page refresh
- [x] Preset Workspace tests cover save/update/duplicate/delete rules with an in-memory persistence port
