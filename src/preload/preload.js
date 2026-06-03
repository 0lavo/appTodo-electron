const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    loadTask: () => ipcRenderer.invoke('task-load'),
    saveTask: (task) => ipcRenderer.invoke('task-save', task),
    getInfoSystem: () => ipcRenderer.invoke('system-info')
});