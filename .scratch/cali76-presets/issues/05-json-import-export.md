# 05 — JSON import / export

**What to build:** The user can export their User Presets as JSON (Factory Presets excluded from the backup) and import a JSON file that always adds presets as new (new ids; on name clash append Copy / Copy 2). Round-trip is verifiable through the Preset Workspace.

**Blocked by:** 03 — User Presets: save, duplicate, delete, persist

**Status:** ready-for-agent

- [ ] Export downloads or provides JSON of User Presets only
- [ ] Import adds each preset as a new User Preset with new ids
- [ ] Import never silently overwrites existing User Presets
- [ ] Name clashes get a suffix such as Copy, Copy 2
- [ ] Preset Workspace tests cover export contents and import-always-add behavior
