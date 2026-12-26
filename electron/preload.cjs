const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rebusDesktop', {
  isDesktop: true,
  openGuest: (sound) => ipcRenderer.invoke('rebus:open-guest', Boolean(sound)),
  toggleFullscreen: () => ipcRenderer.invoke('rebus:toggle-fullscreen'),
});
