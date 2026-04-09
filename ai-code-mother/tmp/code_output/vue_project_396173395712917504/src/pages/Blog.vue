<template>
  <div class="blog">
    <div class="container">
      <h1 class="page-title">博客文章</h1>
      <p class="page-subtitle">这里是我所有的技术分享和生活记录</p>
      
      <div class="blog-grid">
        <div v-for="post in blogPosts" :key="post.id" class="blog-post">
          <div class="post-header">
            <img :src="post.image" :alt="post.title" class="post-thumbnail">
            <div class="post-category">{{ post.category }}</div>
          </div>
          <div class="post-body">
            <h2>{{ post.title }}</h2>
            <p class="post-excerpt">{{ post.excerpt }}</p>
            <div class="post-meta">
              <span><i class="far fa-calendar"></i> {{ post.date }}</span>
              <span><i class="far fa-comment"></i> {{ post.comments }} 评论</span>
              <span><i class="far fa-eye"></i> {{ post.views }} 阅读</span>
            </div>
            <router-link :to="`/article/${post.id}`" class="read-btn">阅读全文</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const blogPosts = [
  {
    id: 1,
    title: 'Vue3 组合式 API 实战指南',
    excerpt: '深入探讨 Vue3 组合式 API 的核心概念和最佳实践，帮助你写出更优雅的代码。',
    date: '2023-10-15',
    category: '前端开发',
    comments: 24,
    views: 1250,
    image: 'https://picsum.photos/400/250?random=5'
  },
  {
    id: 2,
    title: '现代 CSS 布局技巧',
    excerpt: '掌握 Flexbox 和 Grid 布局，打造响应式网页设计，提升用户体验。',
    date: '2023-10-10',
    category: 'CSS',
    comments: 18,
    views: 980,
    image: 'https://picsum.photos/400/250?random=6'
  },
  {
    id: 3,
    title: 'JavaScript 性能优化',
    excerpt: '从代码层面到网络层面，全面解析 JavaScript 性能优化的关键技巧。',
    date: '2023-10-05',
    category: 'JavaScript',
    comments: 32,
    views: 1560,
    image: 'https://picsum.photos/400/250?random=7'
  },
  {
    id: 4,
    title: 'TypeScript 类型系统深入理解',
    excerpt: '深入理解 TypeScript 的类型系统，提高代码质量和开发效率。',
    date: '2023-09-28',
    category: 'TypeScript',
    comments: 15,
    views: 890,
    image: 'https://picsum.photos/400/250?random=8'
  },
  {
    id: 5,
    title: '响应式设计最佳实践',
    excerpt: '在不同设备上提供一致的用户体验，响应式设计的核心原则和实践。',
    date: '2023-09-20',
    category: 'UI/UX',
    comments: 21,
    views: 1120,
    image: 'https://picsum.photos/400/250?random=9'
  },
  {
    id: 6,
    title: 'Git 工作流与团队协作',
    excerpt: '高效的 Git 工作流实践，提升团队协作效率和代码管理质量。',
    date: '2023-09-15',
    category: '工具',
    comments: 19,
    views: 950,
    image: 'https://picsum.photos/400/250?random=10'
  }
]
</script>

<style scoped>
.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.page-subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 3rem;
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.blog-post {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.blog-post:hover {
  transform: translateY(-5px);
}

.post-header {
  position: relative;
}

.post-thumbnail {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.post-category {
  position: absolute;
  top: 15px;
  right: 15px;
  background: #667eea;
  color: white;
  padding: 5px 15px;
  border-radius: 15px;
  font-size: 0.9rem;
  font-weight: bold;
}

.post-body {
  padding: 1.5rem;
}

.post-body h2 {
  margin-bottom: 1rem;
  color: #333;
  font-size: 1.3rem;
}

.post-excerpt {
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 10px;
}

.post-meta i {
  margin-right: 5px;
}

.read-btn {
  display: inline-block;
  background: #667eea;
  color: white;
  padding: 0.6rem 1.5rem;
  border-radius: 20px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.3s;
}

.read-btn:hover {
  background: #5a6fd8;
}

@media (max-width: 768px) {
  .blog-grid {
    grid-template-columns: 1fr;
  }
  
  .page-title {
    font-size: 2rem;
  }
}
</style>