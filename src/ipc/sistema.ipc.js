const { ipcMain } = require('electron');
const os = require('os');

function registerSistemaIpc() {
    ipcMain.handle('sistema-info', () => {
        return {
            plataform: os.platform(),
            arch: os.arch(),
            cpu: os.cpus().length,
            totalMem: os.totalmem(),
            freemem: os.freemem()
        };
    });
}

module.exports = { registerSistemaIpc };