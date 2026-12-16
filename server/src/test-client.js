const WebSocket = require("ws");

const url = process.env.REAPER_SERVER || "ws://localhost:3080";
const name = process.argv[2] || "TestDriver";
const socket = new WebSocket(url);

socket.on("open", () => {
  console.log("Connected to " + url);
  socket.send(JSON.stringify({ type: "HELLO", protocolVersion: 1, displayName: name }));
  let x = 0;
  setInterval(() => {
    x += 1;
    socket.send(JSON.stringify({
      type: "PLAYER_STATE",
      state: {
        position: { x, y: 0, z: 0 },
        rotation: { heading: 0 },
        speed: 0
      }
    }));
  }, 1000);
});

socket.on("message", (data) => {
  console.log("<", data.toString());
});
socket.on("close", () => console.log("Disconnected."));
socket.on("error", (error) => console.error("Client error:", error.message));
