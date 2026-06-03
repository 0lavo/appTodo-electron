const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    loadTarefas: () => ipcRenderer.invoke('tarefas-load'),
    saveTarefas: (tarefas) => ipcRenderer.invoke('tarefas-save', tarefas),
    obterInfoSistema: () => ipcRenderer.invoke('sistema-info')
});