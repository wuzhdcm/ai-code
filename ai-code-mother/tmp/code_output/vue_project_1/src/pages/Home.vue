<template>
  <div class="home">
    <h1>任务记录管理</h1>
    <p class="subtitle">高效管理您的日常任务</p>
    
    <div class="features">
      <div class="feature-card">
        <h3>📝 添加任务</h3>
        <p>快速记录新的任务事项</p>
      </div>
      <div class="feature-card">
        <h3>✅ 完成任务</h3>
        <p>标记已完成的任务</p>
      </div>
      <div class="feature-card">
        <h3>📊 进度追踪</h3>
        <p>实时查看任务完成情况</p>
      </div>
    </div>
    
    <div class="stats">
      <div class="stat-item">
        <span class="stat-number">{{ totalTasks }}</span>
        <span class="stat-label">总任务数</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ completedTasks }}</span>
        <span class="stat-label">已完成</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ pendingTasks }}</span>
        <span class="stat-label">待完成</span>
      </div>
    </div>
    
    <router-link to="/tasks" class="cta-button">开始记录任务</router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const tasks = ref([
  { id: 1, title: '学习Vue3', completed: true },
  { id: 2, title: '完成项目开发', completed: false },
  { id: 3, title: '编写文档', completed: false }
])

const totalTasks = computed(() => tasks.value.length)
const completedTasks = computed(() => tasks.value.filter(t => t.completed).length)
const pendingTasks = computed(() => tasks.value.filter(t => !t.completed).length)
</script>

<style scoped>
.home {
  text-align: center;
}

h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.feature-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-card h3 {
  color: #3498db;
  margin-bottom: 0.5rem;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin: 2rem 0;
}

.stat-item {
  background: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.stat-number {
  display: block;
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
}

.stat-label {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.cta-button {
  display: inline-block;
  background: #3498db;
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 4px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.3s;
}

.cta-button:hover {
  background: #2980b9;
}

@media (max-width: 768px) {
  .features {
    grid-template-columns: 1fr;
  }
  
  .stats {
    flex-direction: column;
    align-items: center;
  }
}
</style>