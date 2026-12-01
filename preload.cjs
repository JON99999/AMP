const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  spawnLiveRead: (data) => ipcRenderer.invoke('spawn-live-read', data),
  getLiveReadData: () => ipcRenderer.invoke('get-live-read-data'),
  logLiveReadCommit: (payload) => ipcRenderer.invoke('log-live-read-commit', payload),
  ackChildWindowCommit: (requestId) => ipcRenderer.send('child-window-commit-ack', requestId),
  ackLiveReadCommit: (requestId) => ipcRenderer.send('child-window-commit-ack', requestId),
  onLiveReadLogged: (callback) => {
    const handler = (event, payload) => callback(payload);
    ipcRenderer.on('live-read-logged', handler);
    return () => {
      ipcRenderer.removeListener('live-read-logged', handler);
    };
  },
  onLiveReadOpened: (callback) => {
    const handler = (event, data) => callback(data);
    ipcRenderer.on('live-read-opened', handler);
    return () => {
      ipcRenderer.removeListener('live-read-opened', handler);
    };
  },
  onLiveReadClosed: (callback) => {
    const handler = () => callback();
    ipcRenderer.on('live-read-closed', handler);
    return () => {
      ipcRenderer.removeListener('live-read-closed', handler);
    };
  },
  focusLiveReadWindow: () => ipcRenderer.invoke('focus-live-read-window'),
  closeLiveReadWindow: () => ipcRenderer.invoke('close-live-read-window'),
  spawnAdminMessage: (data) => ipcRenderer.invoke('spawn-admin-message', data),
  getAdminMessageData: () => ipcRenderer.invoke('get-admin-message-data'),
  commitAdminMessageAck: (payload) => ipcRenderer.invoke('commit-admin-message-ack', payload),
  onAdminMessageOpened: (callback) => {
    const handler = (event, data) => callback(data);
    ipcRenderer.on('admin-message-opened', handler);
    return () => {
      ipcRenderer.removeListener('admin-message-opened', handler);
    };
  },
  onAdminMessageClosed: (callback) => {
    const handler = () => callback();
    ipcRenderer.on('admin-message-closed', handler);
    return () => {
      ipcRenderer.removeListener('admin-message-closed', handler);
    };
  },
  onAdminMessageAcknowledged: (callback) => {
    const handler = (event, payload) => callback(payload);
    ipcRenderer.on('admin-message-acknowledged', handler);
    return () => {
      ipcRenderer.removeListener('admin-message-acknowledged', handler);
    };
  },
  focusAdminMessageWindow: () => ipcRenderer.invoke('focus-admin-message-window'),
  closeAdminMessageWindow: () => ipcRenderer.invoke('close-admin-message-window'),
  onNavigate: (callback) => {
    const handler = (event, data) => callback(data);
    ipcRenderer.on('navigate-tab', handler);
    return () => {
      ipcRenderer.removeListener('navigate-tab', handler);
    };
  },
  setActiveTabMenu: (tab, subTab) => ipcRenderer.send('set-active-tab-menu', { tab, subTab }),
  setLiveReadActive: (active) => ipcRenderer.send('set-live-read-active', active),
  selectFolder: (defaultPath) => ipcRenderer.invoke('dialog:openDirectory', defaultPath),
  browseFolder: (defaultPath) => ipcRenderer.invoke('browse-folder', defaultPath),
  openPath: (targetPath) => ipcRenderer.invoke('open-path', targetPath),
  clearAppCache: (options) => ipcRenderer.invoke('clear-app-cache', options),
  openDevTools: () => ipcRenderer.invoke('open-dev-tools'),
  openExternalUrl: (url) => ipcRenderer.invoke('open-external-url', url),
});


