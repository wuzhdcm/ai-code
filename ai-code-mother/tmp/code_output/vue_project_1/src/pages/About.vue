<template>
  <div class="about">
    <h1>关于任务记录网站</h1>
    
    <div class="about-content">
      <div class="about-card">
        <h2>📋 项目简介</h2>
        <p>这是一个简单的任务记录管理网站，帮助您高效管理日常任务和工作事项。</p>
        <p>通过直观的界面，您可以轻松添加、完成和删除任务，实时跟踪任务进度。</p>
      </div>
      
      <div class="about-card">
        <h2>✨ 主要功能</h2>
        <ul>
          <li>添加新任务</li>
          <li>标记任务完成状态</li>
          <li>删除不需要的任务</li>
          <li>实时统计任务进度</li>
          <li>响应式设计，支持移动设备</li>
        </ul>
      </div>
      
      <div class="about-card">
        <h2>🛠️ 技术栈</h2>
        <div class="tech-stack">
          <span class="tech-item">Vue 3</span>
          <span class="tech-item">Composition API</span>
          <span class="tech-item">Vite</span>
          <span class="tech-item">Vue Router</span>
          <span class="tech-item">原生 CSS</span>
        </div>
      </div>
      
      <div class="about-card">
        <h2>🎯 设计理念</h2>
        <p>我们致力于打造简洁、高效、易用的任务管理工具。</p>
        <p>无需复杂的功能，专注于核心的任务记录需求，让您的工作更加有条理。</p>
      </div>
    </div>
    
    <div class="contact-info">
      <p>如果您有任何建议或反馈，欢迎随时联系我们。</p>
      <p class="email">📧 contact@task-recorder.com</p>
    </div>
  </div>
</template>

<style scoped>
.about {
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  color: #2c3e50;
  text-align: center;
  margin-bottom: 2rem;
}

.about-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.about-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.about-card h2 {
  color: #3498db;
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

.about-card p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 0.5rem;
}

.about-card ul {
  list-style: none;
  padding-left: 0;
}

.about-card li {
  padding: 0.3rem 0;
  color: #555;
  position: relative;
  padding-left: 1.5rem;
}

.about-card li:before {
  content: "✓";
  color: #2ecc71;
  position: absolute;
  left: 0;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-item {
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
}

.contact-info {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.contact-info p {
  color: #555;
  margin-bottom: 0.5rem;
}

.email {
  color: #3498db;
  font-weight: bold;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
  }
  
  .tech-stack {
    justify-content: center;
  }
}
</style>