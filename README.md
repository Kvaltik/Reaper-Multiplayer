# Reaper Multiplayer

Independent multiplayer project for Euro Truck Simulator 2 (Steam).

**Status: early prototype — not playable yet.** The current foundation contains a WebSocket test server and a minimal Electron launcher. It does not yet connect to ETS2, read telemetry, or display other players' trucks in the game.

## Goals
- Windows 10/11 support.
- Initial target: 10–20 players per server.
- Dedicated server, player profiles and convoy features.
- Dark interface: black, charcoal and deep red.

## Repository layout
- launcher/ — Windows desktop launcher (Electron).
- server/ — multiplayer networking prototype.
- shared/protocol/ — message protocol documentation.
- game-client/ — planned ETS2 integration components.
- docs/ — architecture and roadmap.

## Run the prototype server
Open a terminal in server/, run npm install, then npm start. The prototype listens at ws://localhost:3080.

## Run the launcher
Open a terminal in launcher/, run npm install, then npm start.

## Important technical note
SCS telemetry provides information about the local game session. It does not, by itself, create or render remote trucks. Rendering other players inside ETS2 is a separate engineering milestone. Reaper Multiplayer will not claim to be a working in-game multiplayer until that is implemented and tested.

## Disclaimer
Reaper Multiplayer is an independent community project and is not affiliated with or endorsed by SCS Software. Euro Truck Simulator 2 is a trademark of its respective owner.
