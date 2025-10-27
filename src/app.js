const addTaskButtons = document.querySelectorAll('.add-task');
const taskForm = document.getElementById('task-form');
const saveButton = document.getElementById('save-task');
const cancelButton = document.getElementById('cancel-task');
const todoColumn = document.getElementById('todo');

let currentColumn = null;

addTaskButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        currentColumn = e.target.parentElement;
        taskForm.style.display = 'block';
    });
});

cancelButton.addEventListener('click', () => {
    taskForm.style.display = 'none';
});

saveButton.addEventListener('click', () => {
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-desc').value;
    createTask(title, description, currentColumn);
    taskForm.style.display = 'none';
});

function getTaskCount() {
    return document.querySelectorAll('.task').length;
}

function createTask(title, description, column) {
    const task = document.createElement('div');
    task.classList.add('task');
    task.innerHTML = `
        <h3>${title}</h3>
        <p>${description}</p>
    `;
    column.appendChild(task);
}
