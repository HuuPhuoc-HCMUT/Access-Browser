const { app, BrowserWindow } = require('electron');
const path = require('node:path');

function allowedAddress(value) {
  try { return ['http:', 'https:'].includes(new URL(value).protocol); }
  catch { return false; }
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1200, height: 800, minWidth: 600, minHeight: 400,
    title: 'Access Browser',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, webviewTag: true },
  });
  window.webContents.on('will-attach-webview', (event, preferences, params) => {
    if (!allowedAddress(params.src)) { event.preventDefault(); return; }
    delete preferences.preload;
    preferences.nodeIntegration = false;
    preferences.contextIsolation = true;
    preferences.sandbox = true;
  });
  window.webContents.on('did-attach-webview', (_event, contents) => {
    contents.setWindowOpenHandler(() => ({ action: 'deny' }));
    contents.on('will-navigate', (event, url) => { if (!allowedAddress(url)) event.preventDefault(); });
    contents.on('will-redirect', (event, url) => { if (!allowedAddress(url)) event.preventDefault(); });
  });
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.loadFile(path.join(__dirname, '../dist/index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
