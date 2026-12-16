# Game client — planned

This directory is reserved for the future ETS2 client components:

- telemetry-bridge: read local game telemetry through a supported interface;
- network-client: connect to the Reaper Multiplayer server;
- game-integration: investigate and implement a supported way to display remote vehicles.

Nothing in this directory currently injects into, modifies, or connects to ETS2. The critical first task is to verify whether remote vehicle rendering can be implemented reliably and compatibly.
