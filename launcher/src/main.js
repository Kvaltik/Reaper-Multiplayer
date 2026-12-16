const { app, BrowserWindow } = require("electron");
const path = require("node:path");

function createWindow() {
  const window = new BrowserWindow({
    width: 1100, height: 720, minWidth: 850, minHeight: 600,
    backgroundColor: "#101014", title: "Reaper Multiplayer",
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  window.loadFile(path.join(__dirname, "../index.html"));
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
