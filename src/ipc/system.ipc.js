const { ipcMain } = require('electron');
const os = require('os');

function registerSystemIpc() {
    ipcMain.handle('system-info', () => {
        return {
            platform: os.platform(),
            arch: os.arch(),
            cpu: os.cpus().length,
            totalMem: os.totalmem(),
            freemem: os.freemem()
        };
    });
}

module.exports = { registerSystemIpc };