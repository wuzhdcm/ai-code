<template>
  <div class="home">
    <!-- 英雄区域 -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">欢迎来到我的技术博客</h1>
          <p class="hero-subtitle">
            分享前端开发、JavaScript、Vue.js 等技术，记录学习与成长的点滴
          </p>
          <div class="hero-actions">
            <router-link to="/articles" class="btn btn-primary">
              浏览文章
            </router-link>
            <router-link to="/about" class="btn btn-secondary">
              关于作者
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- 精选文章 -->
    <section class="featured-articles">
      <div class="container">
        <h2 class="section-title">精选文章</h2>
        <div class="articles-grid">
          <ArticleCard 
            v-for="article in featuredArticles" 
            :key="article.id"
            :article="article"
          />
        </div>
      </div>
    </section>

    <!-- 技术栈展示 -->
    <section class="tech-stack">
      <div class="container">
        <h2 class="section-title">技术栈</h2>
        <div class="tech-grid">
          <div class="tech-item">
            <div class="tech-icon">⚡</div>
            <h3 class="tech-name">Vue 3</h3>
            <p class="tech-desc">使用 Composition API 构建响应式应用</p>
          </div>
          <div class="tech-item">
            <div class="tech-icon">🚀</div>
            <h3 class="tech-name">Vite</h3>
            <p class="tech-desc">快速的构建工具，极速的开发体验</p>
          </div>
          <div class="tech-item">
            <div class="tech-icon">🎨</div>
            <h3 class="tech-name">CSS3</h3>
            <p class="tech-desc">现代 CSS 特性，响应式设计</p>
          </div>
          <div class="tech-item">
            <div class="tech-icon">📱</div>
            <h3 class="tech-name">移动优先</h3>
            <p class="tech-desc">适配所有设备的响应式设计</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 最新动态 -->
    <section class="latest-updates">
      <div class="container">
        <h2 class="section-title">最新动态</h2>
        <div class="updates-list">
          <div class="update-item">
            <div class="update-date">2024-01-15</div>
            <div class="update-content">
              发布了新文章《Vue3 Composition API 最佳实践》
            </div>
          </div>
          <div class="update-item">
            <div class="update-date">2024-01-10</div>
            <div class="update-content">
              网站完成响应式设计优化，支持移动端访问
            </div>
          </div>
          <div class="update-item">
            <div class="update-date">2024-01-05</div>
            <div class="update-content">
              新增文章分类功能，方便查找相关内容
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ArticleCard from '@/components/ArticleCard.vue'

// 精选文章数据
const featuredArticles = ref([
  {
    id: 1,
    title: 'Vue3 Composition API 深度解析',
    excerpt: '深入探讨 Vue3 Composition API 的核心概念和使用技巧，帮助你更好地组织组件逻辑。',
    cover: 'https://picsum.photos/400/250?random=1',
    category: 'Vue.js',
    date: '2024-01-15',
    readTime: '8分钟'
  },
  {
    id: 2,
    title: 'JavaScript 异步编程完全指南',
    excerpt: '从回调函数到 async/await，全面解析 JavaScript 异步编程的各种模式和实践。',
    cover: 'https://picsum.photos/400/250?random=2',
    category: 'JavaScript',
    date: '2024-01-12',
    readTime: '12分钟'
  },
  {
    id: 3,
    title: '现代 CSS 布局技巧',
    excerpt: 'Flexbox、Grid 和现代 CSS 布局技术的实战应用，打造响应式网页设计。',
    cover: 'https://picsum.photos/400/250?random=3',
    category: 'CSS',
    date: '2024-01-08',
    readTime: '6分钟'
  }
])
</script>

<style>
.home {
  padding-bottom: 60px;
}

/* 英雄区域 */
.hero {
  background: linear-gradient(135deg, #3498db, #2c3e50);
  color: white;
  padding: 100px 0;
  text-align: center;
  margin-bottom: 60px;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 20px;
  font-weight: bold;
}

.hero-subtitle {
  font-size: 1.2rem;
  margin-bottom: 40px;
  opacity: 0.9;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
}

/* 精选文章 */
.featured-articles {
  margin-bottom: 80px;
}

.section-title {
  font-size: 2.2rem;
  text-align: center;
  margin-bottom: 50px;
  color: #2c3e50;
  position: relative;
}

.section-title::after {
  content: '';
  display: block;
  width: 60px;
  height: 3px;
  background: #3498db;
  margin: 15px auto 0;
  border-radius: 2px;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

/* 技术栈 */
.tech-stack {
  background: #f8f9fa;
  padding: 80px 0;
  margin-bottom: 80px;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.tech-item {
  background: white;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  transition: transform 0.3s, box-shadow 0.3s;
}

.tech-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.tech-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.tech-name {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #2c3e50;
}

.tech-desc {
  color: #666;
  line-height: 1.6;
}

/* 最新动态 */
.latest-updates {
  margin-bottom: 60px;
}

.updates-list {
  max-width: 800px;
  margin: 0 auto;
}

.update-item {
  display: flex;
  align-items: center;
  padding: 25px;
  background: white;
  border-radius: 10px;
  margin-bottom: 20px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.05);
  transition: transform 0.3s;
}

.update-item:hover {
  transform: translateX(5px);
}

.update-date {
  min-width: 120px;
  font-weight: bold;
  color: #3498db;
  font-size: 1.1rem;
}

.update-content {
  flex: 1;
  font-size: 1.1rem;
  color: #333;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero {
    padding: 60px 0;
  }
  
  .hero-title {
    font-size: 2.2rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
  
  .hero-actions .btn {
    width: 200px;
  }
  
  .articles-grid {
    grid-template-columns: 1fr;
  }
  
  .tech-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .update-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .update-date {
    min-width: auto;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 1.8rem;
  }
  
  .section-title {
    font-size: 1.8rem;
  }
  
  .tech-grid {
    grid-template-columns: 1fr;
  }
  
  .tech-item {
    padding: 25px 20px;
  }
}
</style>