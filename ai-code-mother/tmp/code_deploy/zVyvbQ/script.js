let tasks = [];

function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();
    if (taskText) {
        tasks.push({text: taskText, completed: false});
        input.value = '';
        renderTasks();
    }
}

function renderTasks() {
    const list = document.getElementById('taskList');
    list.innerHTML = tasks.map((task, index) => `
        <li class="${task.completed ? 'completed' : ''}">
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button onclick="deleteTask(${index})">删除</button>
        </li>
    `).join('');
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}