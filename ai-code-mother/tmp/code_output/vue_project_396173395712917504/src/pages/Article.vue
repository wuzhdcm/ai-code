<template>
  <div class="article">
    <div class="container">
      <div class="article-header">
        <h1 class="article-title">{{ article.title }}</h1>
        <div class="article-meta">
          <span><i class="far fa-calendar"></i> {{ article.date }}</span>
          <span><i class="far fa-user"></i> {{ article.author }}</span>
          <span><i class="far fa-eye"></i> {{ article.views }} 阅读</span>
          <span><i class="far fa-comment"></i> {{ article.comments }} 评论</span>
        </div>
        <div class="article-category">{{ article.category }}</div>
      </div>
      
      <div class="article-image">
        <img :src="article.image" :alt="article.title">
      </div>
      
      <div class="article-content">
        <p>在当今快速发展的前端开发领域，Vue3 的组合式 API 为我们带来了全新的开发体验。这种新的 API 设计模式不仅让代码更加模块化，还大大提高了代码的可复用性和可维护性。</p>
        
        <h2>组合式 API 的优势</h2>
        <p>组合式 API 的核心思想是将相关的逻辑组织在一起，而不是按照选项（data、methods、computed 等）来组织。这种方式使得代码更加清晰，特别是在处理复杂组件时。</p>
        
        <p>通过使用 setup 函数，我们可以将组件的逻辑按照功能进行分组，每个功能相关的响应式数据、计算属性和方法都可以放在一起。这样不仅便于理解，也便于测试和维护。</p>
        
        <h2>实际应用场景</h2>
        <p>在实际项目中，组合式 API 特别适合处理以下场景：</p>
        <ul>
          <li>复杂的表单验证逻辑</li>
          <li>数据获取和状态管理</li>
          <li>第三方库的集成</li>
          <li>可复用的业务逻辑</li>
        </ul>
        
        <p>通过将相关逻辑提取为自定义组合函数，我们可以在不同的组件中复用这些逻辑，大大提高了开发效率。</p>
        
        <h2>最佳实践建议</h2>
        <p>在使用组合式 API 时，建议遵循以下最佳实践：</p>
        <ol>
          <li>保持组合函数的单一职责</li>
          <li>合理使用响应式 API</li>
          <li>注意内存管理，及时清理副作用</li>
          <li>编写清晰的文档和示例</li>
        </ol>
        
        <p>总之，Vue3 的组合式 API 为我们提供了一种更加灵活和强大的方式来组织组件逻辑。通过合理使用这一特性，我们可以构建出更加健壮和可维护的应用程序。</p>
      </div>
      
      <div class="article-tags">
        <span class="tag" v-for="tag in article.tags" :key="tag">{{ tag }}</span>
      </div>
      
      <div class="article-actions">
        <button class="action-btn like-btn" @click="likeArticle">
          <i class="far fa-thumbs-up"></i> 点赞 ({{ article.likes }})
        </button>
        <button class="action-btn share-btn" @click="shareArticle">
          <i class="fas fa-share-alt"></i> 分享
        </button>
        <router-link to="/blog" class="action-btn back-btn">
          <i class="fas fa-arrow-left"></i> 返回博客列表
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const article = ref({
  id: 1,
  title: 'Vue3 组合式 API 实战指南',
  date: '2023-10-15',
  author: '张三',
  views: 1250,
  comments: 24,
  category: '前端开发',
  image: 'https://picsum.photos/800/400?random=11',
  likes: 156,
  tags: ['Vue3', '前端开发', 'JavaScript', '组合式API']
})

const likeArticle = () => {
  article.value.likes++
}

const shareArticle = () => {
  alert('文章已复制到剪贴板，可以分享给朋友了！')
}

onMounted(() => {
  // 在实际应用中，这里会根据路由参数获取文章数据
  const articleId = route.params.id
  console.log('加载文章:', articleId)
})
</script>

<style scoped>
.article-header {
  text-align: center;
  margin-bottom: 2rem;
}

.article-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #333;
}

.article-meta {
  display: flex;
  justify-content: center;
  gap: 2rem;
  color: #666;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.article-meta i {
  margin-right: 5px;
}

.article-category {
  display: inline-block;
  background: #667eea;
  color: white;
  padding: 5px 20px;
  border-radius: 20px;
  font-weight: bold;
}

.article-image {
  margin-bottom: 2rem;
}

.article-image img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.article-content {
  max-width: 800px;
  margin: 0 auto 3rem;
  line-height: 1.8;
  color: #444;
}

.article-content h2 {
  margin: 2rem 0 1rem;
  color: #333;
}

.article-content p {
  margin-bottom: 1.5rem;
}

.article-content ul, .article-content ol {
  margin-bottom: 1.5rem;
  padding-left: 2rem;
}

.article-content li {
  margin-bottom: 0.5rem;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 2rem;
  justify-content: center;
}

.tag {
  background: #f0f0f0;
  color: #666;
  padding: 5px 15px;
  border-radius: 15px;
  font-size: 0.9rem;
}

.article-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.action-btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: all 0.3s;
}

.like-btn {
  background: #ff6b6b;
  color: white;
}

.like-btn:hover {
  background: #ff5252;
}

.share-btn {
  background: #4ecdc4;
  color: white;
}

.share-btn:hover {
  background: #3dbdb4;
}

.back-btn {
  background: #667eea;
  color: white;
}

.back-btn:hover {
  background: #5a6fd8;
}

@media (max-width: 768px) {
  .article-title {
    font-size: 2rem;
  }
  
  .article-meta {
    gap: 1rem;
  }
  
  .article-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .action-btn {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
}
</style>