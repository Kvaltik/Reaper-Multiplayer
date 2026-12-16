const { WebSocketServer, WebSocket } = require("ws");
const { randomUUID } = require("node:crypto");

const PORT = Number(process.env.REAPER_PORT || 3080);
const MAX_MESSAGE_BYTES = 16 * 1024;
const MAX_STATE_MESSAGES_PER_SECOND = 20;
const wss = new WebSocketServer({ port: PORT, maxPayload: MAX_MESSAGE_BYTES });
const players = new Map();

function send(socket, message) {
  if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
}

function broadcast(message, exceptSocket = null) {
  const payload = JSON.stringify(message);
  for (const player of players.values()) {
    if (player.socket !== exceptSocket && player.socket.readyState === WebSocket.OPEN) player.socket.send(payload);
  }
}

function validState(state) {
  if (!state || typeof state !== "object") return false;
  const p = state.position;
  const r = state.rotation;
  return Boolean(p && r &&
    Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z) &&
    Number.isFinite(r.heading) && Number.isFinite(state.speed) &&
    Math.abs(p.x) < 1e9 && Math.abs(p.y) < 1e9 && Math.abs(p.z) < 1e9 &&
    Math.abs(r.heading) < 1e6 && state.speed >= 0 && state.speed < 500);
}

wss.on("connection", (socket) => {
  const playerId = randomUUID();
  const player = { id: playerId, displayName: "Driver", socket, stateMessageCount: 0, rateWindowStart: Date.now() };
  players.set(playerId, player);
  send(socket, { type: "WELCOME", playerId, protocolVersion: 1, prototype: true });

  for (const other of players.values()) {
    if (other.id !== playerId) {
      send(socket, { type: "PLAYER_JOINED", player: { id: other.id, displayName: other.displayName } });
      send(other.socket, { type: "PLAYER_JOINED", player: { id: playerId, displayName: player.displayName } });
    }
  }

  socket.on("message", (raw) => {
    let message;
    try { message = JSON.parse(raw.toString()); }
    catch { send(socket, { type: "ERROR", code: "INVALID_JSON" }); return; }

    if (!message || typeof message.type !== "string") {
      send(socket, { type: "ERROR", code: "INVALID_MESSAGE" }); return;
    }

    if (message.type === "HELLO") {
      if (message.protocolVersion !== 1) {
        send(socket, { type: "ERROR", code: "UNSUPPORTED_PROTOCOL" });
        socket.close(1002, "Unsupported protocol");
        return;
      }
      if (typeof message.displayName === "string") player.displayName = message.displayName.trim().slice(0, 24) || "Driver";
      broadcast({ type: "PLAYER_JOINED", player: { id: playerId, displayName: player.displayName } }, socket);
      return;
    }

    if (message.type === "PLAYER_STATE") {
      const now = Date.now();
      if (now - player.rateWindowStart >= 1000) {
        player.rateWindowStart = now;
        player.stateMessageCount = 0;
      }
      player.stateMessageCount += 1;
      if (player.stateMessageCount > MAX_STATE_MESSAGES_PER_SECOND) {
        send(socket, { type: "ERROR", code: "RATE_LIMITED" }); return;
      }
      if (!validState(message.state)) {
        send(socket, { type: "ERROR", code: "INVALID_STATE" }); return;
      }
      broadcast({ type: "PLAYER_STATE", playerId, state: message.state, serverTime: now }, socket);
      return;
    }
    send(socket, { type: "ERROR", code: "UNKNOWN_MESSAGE_TYPE" });
  });

  socket.on("close", () => {
    players.delete(playerId);
    broadcast({ type: "PLAYER_LEFT", playerId });
  });
  socket.on("error", (error) => console.error("WebSocket client error:", error.message));
});

wss.on("listening", () => {
  console.log("[Reaper Multiplayer] Prototype server listening on ws://localhost:" + PORT);
  console.log("[Reaper Multiplayer] This server does not connect to or modify ETS2.");
});
wss.on("error", (error) => {
  console.error("[Reaper Multiplayer] Server error:", error);
  process.exitCode = 1;
});
