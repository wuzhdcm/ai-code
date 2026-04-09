function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim() === '') return;
    
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `<span>${input.value}</span>
                   <div>
                     <button onclick="this.parentElement.parentElement.classList.toggle('completed')">完成</button>
                     <button onclick="this.parentElement.parentElement.remove()">删除</button>
                   </div>`;
    
    document.getElementById('taskList').appendChild(li);
    input.value = '';
}