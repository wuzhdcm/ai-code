<template>
  <div class="home">
    <div class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">欢迎来到我的个人博客</h1>
          <p class="hero-subtitle">记录技术成长，分享生活感悟</p>
          <router-link to="/blog" class="hero-btn">浏览文章</router-link>
        </div>
      </div>
    </div>
    
    <div class="container">
      <section class="featured-posts">
        <h2 class="section-title">精选文章</h2>
        <div class="posts-grid">
          <div v-for="post in featuredPosts" :key="post.id" class="post-card">
            <div class="post-image">
              <img :src="post.image" :alt="post.title">
            </div>
            <div class="post-content">
              <div class="post-meta">
                <span class="post-category">{{ post.category }}</span>
                <span class="post-date">{{ post.date }}</span>
              </div>
              <h3 class="post-title">{{ post.title }}</h3>
              <p class="post-excerpt">{{ post.excerpt }}</p>
              <router-link :to="`/article/${post.id}`" class="read-more">阅读全文</router-link>
            </div>
          </div>
        </div>
      </section>
      
      <section class="about-preview">
        <div class="about-content">
          <div class="about-text">
            <h2 class="section-title">关于博主</h2>
            <p>我是一名热爱技术的前端开发工程师，专注于现代 Web 开发技术。在这里，我会分享我的学习心得、项目经验和生活感悟。</p>
            <p>我相信技术应该服务于人，好的技术能够创造价值，改善生活。通过这个博客，我希望能够与更多志同道合的朋友交流学习。</p>
            <router-link to="/about" class="about-btn">了解更多</router-link>
          </div>
          <div class="about-image">
            <img src="https://picsum.photos/400/400?random=13" alt="关于博主">
          </div>
        </div>
      </section>
      
      <section class="categories">
        <h2 class="section-title">文章分类</h2>
        <div class="categories-grid">
          <div v-for="category in categories" :key="category.id" class="category-card">
            <div class="category-icon">
              <i :class="category.icon"></i>
            </div>
            <h3>{{ category.name }}</h3>
            <p>{{ category.description }}</p>
            <span class="post-count">{{ category.count }} 篇文章</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
const featuredPosts = [
  {
    id: 1,
    title: 'Vue3 组合式 API 实战指南',
    excerpt: '深入探讨 Vue3 组合式 API 的核心概念和最佳实践，帮助你写出更优雅的代码。',
    date: '2023-10-15',
    category: '前端开发',
    image: 'https://picsum.photos/400/250?random=1'
  },
  {
    id: 2,
    title: '现代 CSS 布局技巧',
    excerpt: '掌握 Flexbox 和 Grid 布局，打造响应式网页设计，提升用户体验。',
    date: '2023-10-10',
    category: 'CSS',
    image: 'https://picsum.photos/400/250?random=2'
  },
  {
    id: 3,
    title: 'JavaScript 性能优化',
    excerpt: '从代码层面到网络层面，全面解析 JavaScript 性能优化的关键技巧。',
    date: '2023-10-05',
    category: 'JavaScript',
    image: 'https://picsum.photos/400/250?random=3'
  }
]

const categories = [
  {
    id: 1,
    name: '前端开发',
    description: 'Vue、React、Angular 等前端框架和技术',
    count: 15,
    icon: 'fab fa-vuejs'
  },
  {
    id: 2,
    name: 'JavaScript',
    description: 'JavaScript 核心概念和高级技巧',
    count: 12,
    icon: 'fab fa-js'
  },
  {
    id: 3,
    name: 'CSS',
    description: '现代 CSS 技术和布局方案',
    count: 8,
    icon: 'fab fa-css3-alt'
  },
  {
    id: 4,
    name: '工具',
    description: '开发工具和工作流优化',
    count: 6,
    icon: 'fas fa-tools'
  }
]
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
  margin-bottom: 4rem;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-btn {
  display: inline-block;
  background: white;
  color: #667eea;
  padding: 1rem 2rem;
  border-radius: 30px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  transition: transform 0.3s, box-shadow 0.3s;
}

.hero-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: #333;
}

.featured-posts {
  margin-bottom: 6rem;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.post-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.post-card:hover {
  transform: translateY(-5px);
}

.post-image img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.post-content {
  padding: 1.5rem;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.post-category {
  background: #667eea;
  color: white;
  padding: 3px 10px;
  border-radius: 15px;
  font-size: 0.9rem;
}

.post-date {
  color: #666;
  font-size: 0.9rem;
}

.post-title {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: #333;
}

.post-excerpt {
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.read-more {
  color: #667eea;
  text-decoration: none;
  font-weight: bold;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.read-more:hover {
  text-decoration: underline;
}

.about-preview {
  margin-bottom: 6rem;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.about-text {
  padding-right: 2rem;
}

.about-text p {
  margin-bottom: 1.5rem;
  line-height: 1.8;
  color: #555;
}

.about-btn {
  display: inline-block;
  background: #667eea;
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.3s;
}

.about-btn:hover {
  background: #5a6fd8;
}

.about-image img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.categories {
  margin-bottom: 4rem;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.category-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.category-card:hover {
  transform: translateY(-5px);
}

.category-icon {
  font-size: 3rem;
  color: #667eea;
  margin-bottom: 1rem;
}

.category-card h3 {
  margin-bottom: 1rem;
  color: #333;
}

.category-card p {
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.6;
}

.post-count {
  display: inline-block;
  background: #f0f0f0;
  color: #666;
  padding: 3px 10px;
  border-radius: 15px;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .posts-grid {
    grid-template-columns: 1fr;
  }
  
  .about-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .about-text {
    padding-right: 0;
  }
}
</style>