<template>
  <div class="about-page">
    <div class="about-header">
      <h1 class="page-title">关于我</h1>
      <p class="page-subtitle">技术爱好者，终身学习者</p>
    </div>

    <div class="about-content">
      <div class="profile-section">
        <div class="profile-image">
          <img src="https://picsum.photos/400/400?random=100" alt="个人头像" />
        </div>
        <div class="profile-info">
          <h2>张三</h2>
          <p class="profile-title">前端开发工程师</p>
          <p class="profile-bio">热爱技术，专注于现代 Web 开发技术的研究和实践。相信技术改变世界，希望通过分享和交流，与大家一起成长。</p>
        </div>
      </div>

      <div class="skills-section">
        <h2 class="section-title">技术栈</h2>
        <div class="skills-grid">
          <div class="skill-card" v-for="skill in skills" :key="skill.name">
            <div class="skill-icon">{{ skill.icon }}</div>
            <h3>{{ skill.name }}</h3>
            <p>{{ skill.description }}</p>
          </div>
        </div>
      </div>

      <div class="experience-section">
        <h2 class="section-title">经历与兴趣</h2>
        <div class="experience-content">
          <div class="experience-item">
            <h3>工作经历</h3>
            <p>拥有 5 年前端开发经验，曾在多家科技公司担任前端开发工程师，参与过多个大型项目的开发和维护。</p>
          </div>
          <div class="experience-item">
            <h3>技术兴趣</h3>
            <p>对 Vue.js、React、TypeScript 等现代前端技术有深入研究，同时也关注用户体验设计和性能优化。</p>
          </div>
          <div class="experience-item">
            <h3>写作分享</h3>
            <p>喜欢通过写作整理和分享学习心得，相信教学相长，分享是最好的学习方式。</p>
          </div>
        </div>
      </div>

      <div class="contact-section">
        <h2 class="section-title">联系我</h2>
        <p>如果你对技术分享、项目合作或其他任何话题感兴趣，欢迎通过以下方式联系我：</p>
        <div class="contact-links">
          <a href="mailto:example@example.com" class="contact-link">📧 邮箱</a>
          <a href="https://github.com" class="contact-link">🐙 GitHub</a>
          <a href="https://twitter.com" class="contact-link">🐦 Twitter</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const skills = [
  {
    name: 'Vue.js',
    icon: '⚡',
    description: '现代前端框架，专注于构建用户界面'
  },
  {
    name: 'JavaScript',
    icon: '📜',
    description: 'Web 开发的核心语言，掌握 ES6+ 特性'
  },
  {
    name: 'CSS',
    icon: '🎨',
    description: '样式设计，响应式布局，动画效果'
  },
  {
    name: 'Vite',
    icon: '🚀',
    description: '下一代前端构建工具，开发体验极佳'
  },
  {
    name: 'Git',
    icon: '📦',
    description: '版本控制，团队协作开发'
  },
  {
    name: 'UI/UX',
    icon: '✨',
    description: '用户体验设计，界面交互优化'
  }
]
</script>

<style scoped>
.about-page {
  max-width: 1000px;
  margin: 0 auto;
  padding-bottom: 3rem;
}

.about-header {
  text-align: center;
  margin-bottom: 3rem;
}

.profile-section {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
  align-items: center;
  margin-bottom: 4rem;
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.profile-image {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto;
}

.profile-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-info h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.profile-title {
  color: #3498db;
  font-weight: 500;
  margin-bottom: 1rem;
}

.profile-bio {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #555;
}

.skills-section {
  margin-bottom: 4rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.skill-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.skill-card:hover {
  transform: translateY(-5px);
}

.skill-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.skill-card h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.skill-card p {
  color: #666;
  font-size: 0.9rem;
}

.experience-section {
  margin-bottom: 4rem;
}

.experience-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.experience-item {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
}

.experience-item h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.experience-item p {
  color: #555;
  line-height: 1.6;
}

.contact-section {
  text-align: center;
  padding: 3rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px;
}

.contact-section p {
  margin-bottom: 2rem;
  opacity: 0.9;
}

.contact-links {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.contact-link {
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  background: rgba(255,255,255,0.2);
  border-radius: 30px;
  transition: background 0.3s;
}

.contact-link:hover {
  background: rgba(255,255,255,0.3);
}

@media (max-width: 768px) {
  .profile-section {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
  
  .profile-image {
    width: 150px;
    height: 150px;
  }
  
  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .experience-content {
    grid-template-columns: 1fr;
  }
  
  .contact-links {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>