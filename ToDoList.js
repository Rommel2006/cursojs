const inputName = document.getElementById('task-name');
const inputDesc = document.getElementById('task-desc');
const inputTime = document.getElementById('task-time');
const selectImportance = document.getElementById('task-importance');
const btnAdd = document.querySelector('.btn-add');
const todoList = document.querySelector('.todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const btnScrollTop = document.querySelector('.scroll-top-btn');

// Estado de la aplicación
let listaTareas = JSON.parse(localStorage.getItem('tareas')) || [];

// 1. Inicialización
document.addEventListener('DOMContentLoaded', () => {
    renderizarTareas();
});

// 2. Funciones del Sistema
const agregarTarea = () => {
    const nombre = inputName.value.trim();
    const descripcion = inputDesc.value.trim();
    const tiempo = inputTime.value.trim();
    const importancia = selectImportance.value;

    // Validador de campos vacíos o duplicados [cite: 10]
    if (!nombre || !tiempo) {
        alert("Error: El nombre y el tiempo estimado son obligatorios.");
        return;
    }

    const isDuplicate = listaTareas.some(t => t.nombre.toLowerCase() === nombre.toLowerCase());
    if (isDuplicate) {
        alert("Error: Esta tarea ya existe.");
        return;
    }

    const nuevaTarea = {
        id: Date.now(),
        nombre,
        descripcion,
        tiempo,
        importancia,
        isCompleted: false
    };

    listaTareas.push(nuevaTarea);
    sincronizarStorage();
    renderizarTareas();
    inputName.value = '';
    inputDesc.value = '';
    inputTime.value = '';
};

const eliminarTarea = (id) => {
    listaTareas = listaTareas.filter(t => t.id !== id);
    sincronizarStorage();
    renderizarTareas();
};

const alternarEstado = (id) => {
    const tarea = listaTareas.find(t => t.id === id);
    if (tarea) {
        tarea.isCompleted = !tarea.isCompleted;
        sincronizarStorage();
        renderizarTareas();
    }
};

const sincronizarStorage = () => {
    localStorage.setItem('tareas', JSON.stringify(listaTareas));
};

// 3. Renderizado y Filtros
const renderizarTareas = (filtro = 'Todas') => {
    todoList.innerHTML = '';
    
    let tareasFiltradas = listaTareas;
    if (filtro === 'Pendientes') tareasFiltradas = listaTareas.filter(t => !t.isCompleted);
    if (filtro === 'Completadas') tareasFiltradas = listaTareas.filter(t => t.isCompleted);

    tareasFiltradas.forEach(tarea => {
        const li = document.createElement('li');
        li.className = `todo-item ${tarea.isCompleted ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="todo-item-header">
                <div class="todo-title-area">
                    <input type="checkbox" ${tarea.isCompleted ? 'checked' : ''}>
                    <p class="todo-title">${tarea.nombre}</p>
                </div>
                <button class="btn-delete">Eliminar</button>
            </div>
            <p class="todo-desc">${tarea.descripcion}</p>
            <div class="todo-meta">
                <span><strong>Tiempo:</strong> ${tarea.tiempo}</span>
                <span><strong>Importancia:</strong> <span class="badge badge-${tarea.importancia.toLowerCase()}">${tarea.importancia}</span></span>
            </div>
        `;

        li.querySelector('input').addEventListener('change', () => alternarEstado(tarea.id));
        li.querySelector('.btn-delete').addEventListener('click', () => eliminarTarea(tarea.id));
        todoList.appendChild(li);
    });
};

// 4. Eventos
btnAdd.addEventListener('click', agregarTarea);

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderizarTareas(e.target.innerText);
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        btnScrollTop.style.display = 'block';
    } else {
        btnScrollTop.style.display = 'none';
    }
});

btnScrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});