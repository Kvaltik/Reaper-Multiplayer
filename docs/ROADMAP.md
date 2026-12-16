# Reaper Multiplayer — Roadmap

A milestone is complete only after its acceptance criteria are tested.

## M0 — Project foundation
- [x] Create repository structure and documentation.
- [x] Add a minimal WebSocket server prototype.
- [x] Add a minimal Electron launcher prototype.
- [ ] Add automated tests and CI.

## M1 — Network prototype
- [ ] Connect two test clients to one server.
- [ ] Assign temporary server-side player IDs.
- [ ] Validate and relay test player-state messages.
- [ ] Handle disconnects and stale sessions.
- [ ] Add protocol version negotiation.

Acceptance: two non-game test clients can exchange validated state through the server.

## M2 — ETS2 telemetry
- [ ] Verify current SCS telemetry interface requirements.
- [ ] Build a small Windows telemetry test application.
- [ ] Detect whether ETS2 is running.
- [ ] Read and document position, rotation, speed and vehicle signals where available.

Acceptance: local ETS2 state is read reliably without modifying game memory.

## M3 — Integration feasibility
- [ ] Investigate supported methods for representing remote vehicles in ETS2.
- [ ] Document technical, compatibility and distribution constraints.
- [ ] Build a minimal proof of concept if a viable supported route exists.

Acceptance: a remote vehicle can be displayed in-game using a documented and maintainable approach. This is a critical project gate.

## M4 — First in-game convoy
- [ ] Synchronize two real game clients.
- [ ] Add interpolation and disconnect cleanup.
- [ ] Synchronize basic lights and indicators if supported.
- [ ] Test game versions and configurations.

## M5 — Community features
- [ ] Accounts and profiles.
- [ ] Server browser and player list.
- [ ] Chat and convoy tools.
- [ ] Moderation and reporting.
- [ ] Persistent statistics.

## M6 — Public test
- [ ] Deploy a dedicated server.
- [ ] Complete security review and load testing.
- [ ] Test with up to the 10–20 player target.
- [ ] Add launcher updates.
- [ ] Publish known limitations and installation instructions.

Until M3 and M4 pass, releases must be labelled prototype/experimental and must not be advertised as a playable ETS2 multiplayer.
