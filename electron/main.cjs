const path = require('node:path');
const { app, BrowserWindow, ipcMain, Menu, shell } = require('electron');

const DIST = path.join(__dirname, '..', 'dist');
const INDEX = path.join(DIST, 'index.html');

let hostWindow = null;
let guestWindow = null;

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createHostWindow() {
  hostWindow = new BrowserWindow({
    width: 1480,
    height: 940,
    minWidth: 1024,
    minHeight: 700,
    backgroundColor: '#0d0b16',
    title: 'Музыкальный ребус — пульт ведущего',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  hostWindow.loadFile(INDEX);
  hostWindow.on('closed', () => {
    hostWindow = null;
    if (guestWindow && !guestWindow.isDestroyed()) guestWindow.close();
  });
}

function openGuestWindow(sound) {
  if (guestWindow && !guestWindow.isDestroyed()) {
    guestWindow.loadFile(INDEX, { query: { screen: 'guest', sound: sound ? '1' : '0' }, hash: '/guest' });
    guestWindow.focus();
    return;
  }
  guestWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 640,
    minHeight: 360,
    backgroundColor: '#0d0b16',
    title: 'Музыкальный ребус — экран гостей',
    autoHideMenuBar: true,
    fullscreenable: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  guestWindow.loadFile(INDEX, { query: { screen: 'guest', sound: sound ? '1' : '0' }, hash: '/guest' });
  guestWindow.on('closed', () => {
    guestWindow = null;
  });
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (hostWindow && !hostWindow.isDestroyed()) {
      if (hostWindow.isMinimized()) hostWindow.restore();
      hostWindow.focus();
    }
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    ipcMain.handle('rebus:open-guest', (_event, sound) => {
      openGuestWindow(Boolean(sound));
      return true;
    });
    ipcMain.handle('rebus:toggle-fullscreen', (event) => {
      const win = BrowserWindow.fromWebContents(event.sender);
      if (!win) return false;
      win.setFullScreen(!win.isFullScreen());
      return win.isFullScreen();
    });
    createHostWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createHostWindow();
    });
  });

  app.on('web-contents-created', (_event, contents) => {
    contents.setWindowOpenHandler(({ url }) => {
      if (url.startsWith('file:') || url.startsWith('http://localhost')) return { action: 'allow' };
      if (url.startsWith('https://')) shell.openExternal(url);
      return { action: 'deny' };
    });
    contents.on('will-navigate', (event, url) => {
      const target = new URL(url);
      if (target.protocol !== 'file:') event.preventDefault();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
