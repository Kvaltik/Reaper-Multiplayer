# Reaper Multiplayer — Architecture

Status: initial design, subject to change.

## Components

### Windows launcher
Electron desktop application responsible for showing project/server status, launching ETS2 through Steam, and later handling sign-in, settings and updates. The launcher is not the multiplayer game client.

### Game client (planned)
The game-client directory is reserved for:
- Telemetry Bridge: reads local ETS2 telemetry through a supported SCS interface.
- Network Client: sends local player state to the Reaper server and receives nearby player states.
- Game Integration: the component that must make remote vehicles appear in ETS2.

Telemetry and networking can be developed independently, but neither one renders remote vehicles. The Game Integration component is the main feasibility risk and must be validated before promising a playable multiplayer.

### Multiplayer server
The current prototype uses Node.js and WebSocket for development. It provides a starting point for client connections, temporary player sessions and basic state routing. It is not production-ready. Authentication, persistence, authorization, movement checks, reconnect handling and monitoring remain future work.

## Proposed data flow
1. The local game client reads local player state from a supported telemetry interface.
2. The network client sends state updates to the Reaper server.
3. The server validates and distributes updates to other clients.
4. The game integration layer consumes remote states and displays remote vehicles in ETS2.

Step 4 is not implemented. Until it works, this is only a network prototype.

## Initial technical choices
| Area | Initial choice | Reason |
| --- | --- | --- |
| Launcher | Electron + JavaScript | Fast Windows desktop prototype |
| Prototype server | Node.js | Simple iteration |
| Transport | WebSocket | Convenient first end-to-end test |
| Game telemetry | SCS telemetry interface (to be verified) | Supported local game data access |
| Database | PostgreSQL (planned) | Persistent accounts and statistics |
| Game integration | Open feasibility investigation | Must support remote vehicle rendering |

UDP may be evaluated later after measuring the WebSocket prototype and defining reliability, ordering and interpolation requirements.

## Security principles
- Never trust position, speed, identity or permissions supplied by a client.
- Validate message type, schema, numeric ranges and message frequency.
- Keep secrets out of the repository.
- Use authenticated sessions before public deployment.
- Keep administrative operations server-side.
- Do not use unsupported memory modification or bypass game protections.

## Initial target
The design target is 10–20 players. This is a goal, not a measured capacity claim. Load testing will determine actual limits.
