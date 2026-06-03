const { ipcMain } = require('electron');
const taskService = require('../services/taskService');

function registerTaskIpc() {
    ipcMain.handle('task-load', () => taskService.load());
    ipcMain.handle('task-save', (event, task) => taskService.save(task));
}

module.exports = { registerTaskIpc };