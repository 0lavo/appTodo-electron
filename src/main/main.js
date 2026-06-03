const {app, BrowserWindow } = require('electron');
const { join } = require('path');
const { registerTarefasIpc } = require('../ipc/tarefas.ipc');
const { registerSistemaIpc } = require('../ipc/sistema.ipc');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: join(__dirname, '../preload/preload.js'),
            nodeIntegration: false,
            contextIsolation: true
        }
    });
    win.loadFile(join(__dirname,'../renderer/index.html'));
}


app.whenReady().then(() => {
    registerTarefasIpc();
    registerSistemaIpc();
    createWindow();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});