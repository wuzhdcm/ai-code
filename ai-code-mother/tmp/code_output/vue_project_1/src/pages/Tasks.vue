<template>
  <div class="tasks">
    <h1>任务列表</h1>
    
    <div class="task-form">
      <input 
        v-model="newTask" 
        @keyup.enter="addTask"
        placeholder="输入新任务..."
        class="task-input"
      />
      <button @click="addTask" class="add-button">添加</button>
    </div>
    
    <div class="task-list">
      <div 
        v-for="task in tasks" 
        :key="task.id"
        :class="['task-item', { completed: task.completed }]"
      >
        <input 
          type="checkbox" 
          v-model="task.completed"
          class="task-checkbox"
        />
        <span class="task-title">{{ task.title }}</span>
        <button @click="deleteTask(task.id)" class="delete-button">删除</button>
      </div>
    </div>
    
    <div class="task-stats">
      <p>总任务: {{ totalTasks }} | 已完成: {{ completedTasks }} | 待完成: {{ pendingTasks }}</p>
      <p v-if="completedTasks === totalTasks && totalTasks > 0" class="success-message">
        🎉 恭喜！所有任务已完成！
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const tasks = ref([
  { id: 1, title: '学习Vue3', completed: true },
  { id: 2, title: '完成项目开发', completed: false },
  { id: 3, title: '编写文档', completed: false },
  { id: 4, title: '测试应用功能', completed: false }
])

const newTask = ref('')
let nextId = 5

const addTask = () => {
  if (newTask.value.trim()) {
    tasks.value.push({
      id: nextId++,
      title: newTask.value.trim(),
      completed: false
    })
    newTask.value = ''
  }
}

const deleteTask = (id) => {
  tasks.value = tasks.value.filter(task => task.id !== id)
}

const totalTasks = computed(() => tasks.value.length)
const completedTasks = computed(() => tasks.value.filter(t => t.completed).length)
const pendingTasks = computed(() => tasks.value.filter(t => !t.completed).length)
</script>

<style scoped>
.tasks {
  max-width: 600px;
  margin: 0 auto;
}

h1 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  text-align: center;
}

.task-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.task-input {
  flex: 1;
  padding: 0.8rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.task-input:focus {
  outline: none;
  border-color: #3498db;
}

.add-button {
  background: #2ecc71;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.add-button:hover {
  background: #27ae60;
}

.task-list {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.task-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
  transition: background 0.3s;
}

.task-item:hover {
  background: #f8f9fa;
}

.task-item.completed {
  background: #f8fff8;
}

.task-item.completed .task-title {
  text-decoration: line-through;
  color: #95a5a6;
}

.task-checkbox {
  margin-right: 1rem;
  transform: scale(1.2);
}

.task-title {
  flex: 1;
  color: #2c3e50;
}

.delete-button {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.delete-button:hover {
  background: #c0392b;
}

.task-stats {
  margin-top: 1.5rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.success-message {
  color: #27ae60;
  font-weight: bold;
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  .task-form {
    flex-direction: column;
  }
  
  .task-item {
    flex-wrap: wrap;
  }
  
  .task-title {
    width: 100%;
    margin: 0.5rem 0;
  }
}
</style>