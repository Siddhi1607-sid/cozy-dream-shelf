const { app, BrowserWindow } = require("electron");
const path = require("path");

const iconPath = path.join(__dirname, "appicon.ico");

app.setAppUserModelId("com.yourname.bookshelf");

function createWindow() {
  const win = new BrowserWindow({
    width: 700,
    height: 500,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    frame: false,
    transparent: false,
    icon: iconPath,
    webPreferences: {
      contextIsolation: true
    }
  });

  win.loadFile("index.html");

  // Temporarily turn this on if the app opens blank:
  // win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});