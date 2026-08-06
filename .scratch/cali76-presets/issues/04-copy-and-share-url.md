# 04 — Copy + shareable URL

**What to build:** The user can copy the current Working Set as human-readable text and as JSON, and share a URL encoding name plus six Clock Positions. Opening that URL loads an unsaved Working Set (not auto-saved); the user can then Save into their library. Invalid URLs or Clock Positions are rejected or handled safely without corrupting state.

**Blocked by:** 03 — User Presets: save, duplicate, delete, persist

**Status:** ready-for-agent

- [ ] Copy exports Working Set as readable text (name + six clocks)
- [ ] Copy exports Working Set as JSON
- [ ] Share URL encodes name + six Clock Positions only
- [ ] Opening a valid share URL loads an unsaved Working Set on the Faceplate
- [ ] User can Save that Working Set into User Presets after opening a share URL
- [ ] Invalid share data does not corrupt the Working Set or library
- [ ] Preset Workspace tests cover share encode/decode round-trips and validation failures
