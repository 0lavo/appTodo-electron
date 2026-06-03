const {app, BrowserWindow } = require('electron');
const { join } = require('path');
const { registerTaskIpc } = require('../ipc/task.ipc');
const { registerSystemIpc } = require('../ipc/system.ipc');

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
    registerTaskIpc();
    registerSystemIpc();
    createWindow();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});