const { app } = require('electron');
const { join } = require('path');
const fs = require('fs');

const path = join(app.getPath('userData'), 'tarefas.json');

function load() {
    try {
        return JSON.parse(fs.readFileSync(path, 'utf-8'));
    } catch (error) {
        return [];
    }
}

function save(tarefas) {
    fs.writeFileSync(path, JSON.stringify(tarefas, null, 2), 'utf-8');
}

module.exports = { load, save };