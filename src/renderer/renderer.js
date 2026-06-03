const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('task-list');

let tasks = [];

function render() {
    list.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text; 

        if (task.completed) {
            li.classList.toggle('completed');
        };

        li.addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            save();
        });

        const btnDelete = document.createElement('button');
        btnDelete.textContent = 'Delete';
        btnDelete.addEventListener('click', (event) => {
            event.stopPropagation();
            tasks.splice(index, 1);
            save();    
        });

        li.appendChild(btnDelete);
        list.appendChild(li);
    });
};

async function save() {
    await window.electronAPI.saveTask(tasks);
    render();
};

function addTask() {
    const text = input.value.trim();

    if (text === '') return;

    tasks.push({ text, completed: false });
    input.value = '';
    save();
};

addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') addTask();
});

window.addEventListener('DOMContentLoaded', async () => {
    tasks = await window.electronAPI.loadTask();
    render();
});


