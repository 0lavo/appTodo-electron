const { ipcMain } = require('electron');
const tarefaService = require('../services/tarefaService');

function registerTarefasIpc() {
    ipcMain.handle('tarefas-load', () => tarefaService.load());
    ipcMain.handle('tarefas-save', (event, tarefas) => tarefaService.save(tarefas));
}

module.exports = { registerTarefasIpc };