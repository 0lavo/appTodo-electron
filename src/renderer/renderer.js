const campo = document.getElementById('campo-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');
const lista = document.getElementById('lista-tarefas');

let tarefas = [];

function render() {
    lista.innerHTML = '';

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement('li');
        li.textContent = tarefa.texto; 

        if (tarefa.concluida) {
            li.classList.toggle('concluida');
        };

        li.addEventListener('click', () => {
            tarefas[index].concluida = !tarefas[index].concluida;
            save();
        });

        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.addEventListener('click', (event) => {
            event.stopPropagation();
            tarefas.splice(index, 1);
            save();    
        });

        li.appendChild(btnExcluir);
        lista.appendChild(li);
    });
};

async function save() {
    await window.electronAPI.saveTarefas(tarefas);
    render();
};

function adicionarTarefa() {
    const texto = campo.value.trim();

    if (texto === '') return;

    tarefas.push({ texto, concluida: false });
    campo.value = '';
    save();
};

btnAdicionar.addEventListener('click', adicionarTarefa);

campo.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') adicionarTarefa();
});

window.addEventListener('DOMContentLoaded', async () => {
    tarefas = await window.electronAPI.loadTarefas();
    render();
});


