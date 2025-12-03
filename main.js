const { app, BrowserWindow, globalShortcut, Menu } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    title: "Groomalert Safe Browser",
    icon: path.join(__dirname, "icon.png"),
    autoHideMenuBar: true,
    show: false, // Don't show until ready-to-show (prevents flicker)
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: true,
      webviewTag: true,
      // preload: path.join(__dirname, "preload.js"), // optional if you use preload
    },
  });

  // Maximize the window
  win.maximize();
  win.show();

  win.loadFile("index.html");

  // === BLOCK REFRESH & DEVTOOLS ===

  // Block navigation/refresh on the main window
  win.webContents.on("beforeunload", (e) => {
    e.preventDefault();
  });

  // Disable right-click context menu (blocks "Inspect Element")
  win.webContents.on("context-menu", (e) => {
    e.preventDefault();
  });

  // Runs when the window is fully loaded and ready
  win.webContents.on("did-finish-load", () => {
    // Disable all common refresh shortcuts
    globalShortcut.register("Ctrl+R", () => {});
    globalShortcut.register("Ctrl+Shift+R", () => {});
    globalShortcut.register("F5", () => {});

    // Disable DevTools shortcuts
    globalShortcut.register("Ctrl+Shift+I", () => {});
    globalShortcut.register("Ctrl+Shift+J", () => {});
    globalShortcut.register("Ctrl+Shift+C", () => {});
    globalShortcut.register("F12", () => {});

    // macOS specific shortcuts
    if (process.platform === "darwin") {
      globalShortcut.register("Command+Option+I", () => {});
      globalShortcut.register("Command+Option+J", () => {});
      globalShortcut.register("Command+Shift+C", () => {});
    }
  });

  // Optional: Completely disable menu bar shortcuts (Alt key, etc.)
  Menu.setApplicationMenu(null);
}

// App ready
app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed (except on macOS)
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// Clean up global shortcuts when app quits
app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});
