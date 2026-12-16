# Reaper Multiplayer — Protocol draft

Status: draft for the local networking prototype. Not a stable public API.

Messages are JSON objects sent over the prototype WebSocket connection.

## Client to server
- HELLO: protocolVersion = 1 and displayName (up to 24 characters).
- PLAYER_STATE: state containing position (x, y, z), rotation (heading) and speed.

These values are placeholders for test clients. A production protocol must define coordinate systems, units, origin, precision, update frequency and validation rules before using actual ETS2 telemetry.

## Server to client
- WELCOME: server-assigned playerId and protocolVersion.
- PLAYER_JOINED: public player ID and display name.
- PLAYER_STATE: server-assigned playerId, state and server timestamp.
- PLAYER_LEFT: playerId that disconnected.
- ERROR: machine-readable error code.

## Rules before public use
- Enforce a maximum message size.
- Reject unknown message types and malformed JSON.
- Validate finite numeric values and reasonable ranges.
- Apply per-client rate limits.
- Assign player IDs on the server; never trust a client-supplied ID.
- Add authentication and protocol negotiation.
- Define authoritative coordinate and unit conventions.
