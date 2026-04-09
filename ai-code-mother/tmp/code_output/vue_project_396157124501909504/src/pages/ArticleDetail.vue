<template>
  <div class="article-detail">
    <div class="container">
      <!-- 返回按钮 -->
      <div class="back-nav">
        <router-link to="/articles" class="back-link">
          ← 返回文章列表
        </router-link>
      </div>

      <!-- 文章头部 -->
      <header class="article-header">
        <div class="article-meta">
          <span class="article-category">{{ article.category }}</span>
          <span class="article-date">{{ article.date }}</span>
          <span class="article-read-time">{{ article.readTime }}</span>
        </div>
        
        <h1 class="article-title">{{ article.title }}</h1>
        
        <div class="author-info">
          <div class="author-avatar">
            <img :src="article.author.avatar" :alt="article.author.name">
          </div>
          <div class="author-details">
            <div class="author-name">{{ article.author.name }}</div>
            <div class="author-bio">{{ article.author.bio }}</div>
          </div>
        </div>
      </header>

      <!-- 文章封面 -->
      <div class="article-cover">
        <img :src="article.cover" :alt="article.title">
      </div>

      <!-- 文章内容 -->
      <div class="article-content">
        <!-- 文章摘要 -->
        <div class="article-excerpt">
          <p>{{ article.excerpt }}</p>
        </div>

        <!-- 正文内容 -->
        <div class="article-body">
          <div v-for="(section, index) in article.content" :key="index" class="content-section">
            <h2 v-if="section.title" class="section-title">{{ section.title }}</h2>
            <p v-for="(paragraph, pIndex) in section.paragraphs" :key="pIndex" class="paragraph">
              {{ paragraph }}
            </p>
            <pre v-if="section.code" class="code-block"><code>{{ section.code }}</code></pre>
          </div>
        </div>

        <!-- 标签 -->
        <div class="article-tags">
          <span 
            v-for="tag in article.tags" 
            :key="tag"
            class="tag"
          >
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- 分享和导航 -->
      <div class="article-footer">
        <div class="share-section">
          <h3 class="share-title">分享文章</h3>
          <div class="share-buttons">
            <button class="share-btn">📱</button>
            <button class="share-btn">🐦</button>
            <button class="share-btn">💬</button>
          </div>
        </div>

        <div class="article-navigation">
          <router-link 
            v-if="prevArticle" 
            :to="`/articles/${prevArticle.id}`" 
            class="nav-link prev"
          >
            <span class="nav-label">上一篇</span>
            <span class="nav-title">{{ prevArticle.title }}</span>
          </router-link>
          
          <router-link 
            v-if="nextArticle" 
            :to="`/articles/${nextArticle.id}`" 
            class="nav-link next"
          >
            <span class="nav-label">下一篇</span>
            <span class="nav-title">{{ nextArticle.title }}</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const articleId = parseInt(route.params.id)

// 模拟文章数据
const articles = ref([
  {
    id: 1,
    title: 'Vue3 Composition API 深度解析',
    excerpt: '深入探讨 Vue3 Composition API 的核心概念和使用技巧，帮助你更好地组织组件逻辑。',
    cover: 'https://picsum.photos/800/400?random=1',
    category: 'Vue.js',
    date: '2024-01-15',
    readTime: '8分钟',
    author: {
      name: '张三',
      avatar: 'https://picsum.photos/50/50?random=101',
      bio: '前端开发工程师，专注于 Vue.js 和现代前端技术'
    },
    tags: ['Vue3', 'Composition API', '前端开发', 'JavaScript'],
    content: [
      {
        title: '什么是 Composition API',
        paragraphs: [
          'Composition API 是 Vue 3 引入的一种新的组件逻辑组织方式。它允许开发者将相关的逻辑组织在一起，而不是按照选项（data、methods、computed 等）来分割代码。',
          '这种组织方式使得代码更加清晰，特别是在处理复杂组件时。你可以将相关的逻辑放在同一个函数中，然后在 setup 函数中调用这些函数。'
        ]
      },
      {
        title: '基本用法',
        paragraphs: [
          '使用 Composition API 时，我们需要在组件中定义一个 setup 函数。这个函数会在组件创建之前执行，它接收 props 和 context 两个参数。',
          '在 setup 函数中，我们可以使用 ref、reactive、computed 等函数来创建响应式数据，也可以定义方法和其他逻辑。'
        ],
        code: `import { ref, computed } from 'vue'

export default {
  setup() {
    const count = ref(0)
    const doubleCount = computed(() => count.value * 2)
    
    function increment() {
      count.value++
    }
    
    return {
      count,
      doubleCount,
      increment
    }
  }
}`
      },
      {
        title: '与 Options API 的对比',
        paragraphs: [
          'Options API 是 Vue 2 的主要 API 风格，它将组件的逻辑按照选项（data、methods、computed 等）进行组织。这种方式在简单组件中很直观，但在复杂组件中可能会导致逻辑分散。',
          'Composition API 则允许你将相关的逻辑组织在一起，无论这些逻辑涉及哪些选项。这使得代码更容易理解和维护。'
        ]
      },
      {
        title: '最佳实践',
        paragraphs: [
          '1. 将相关的逻辑提取到自定义组合函数中',
          '2. 使用 TypeScript 以获得更好的类型支持',
          '3. 合理使用 ref 和 reactive',
          '4. 注意响应式数据的解构问题',
          '5. 使用 provide/inject 进行跨组件通信'
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'JavaScript 异步编程完全指南',
    excerpt: '从回调函数到 async/await，全面解析 JavaScript 异步编程的各种模式和实践。',
    cover: 'https://picsum.photos/800/400?random=2',
    category: 'JavaScript',
    date: '2024-01-12',
    readTime: '12分钟',
    author: {
      name: '李四',
      avatar: 'https://picsum.photos/50/50?random=102',
      bio: 'JavaScript 专家，专注于异步编程和性能优化'
    },
    tags: ['JavaScript', '异步编程', 'Promise', 'async/await'],
    content: []
  },
  {
    id: 3,
    title: '现代 CSS 布局技巧',
    excerpt: 'Flexbox、Grid 和现代 CSS 布局技术的实战应用，打造响应式网页设计。',
    cover: 'https://picsum.photos/800/400?random=3',
    category: 'CSS',
    date: '2024-01-08',
    readTime: '6分钟',
    author: {
      name: '王五',
      avatar: 'https://picsum.photos/50/50?random=103',
      bio: 'CSS 专家，专注于现代布局技术和响应式设计'
    },
    tags: ['CSS', 'Flexbox', 'Grid', '响应式设计'],
    content: []
  }
])

// 当前文章
const article = computed(() => {
  return articles.value.find(a => a.id === articleId) || articles.value[0]
})

// 上一篇和下一篇文章
const prevArticle = computed(() => {
  const index = articles.value.findIndex(a => a.id === articleId)
  return index > 0 ? articles.value[index - 1] : null
})

const nextArticle = computed(() => {
  const index = articles.value.findIndex(a => a.id === articleId)
  return index < articles.value.length - 1 ? articles.value[index + 1] : null
})
</script>

<style>
.article-detail {
  padding: 40px 0 80px;
}

.back-nav {
  margin-bottom: 30px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.back-link:hover {
  color: #2980b9;
}

.article-header {
  margin-bottom: 40px;
}

.article-meta {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  color: #666;
  font-size: 0.95rem;
}

.article-category {
  background: #3498db;
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 0.85rem;
}

.article-title {
  font-size: 2.5rem;
  line-height: 1.3;
  color: #2c3e50;
  margin-bottom: 30px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 10px;
}

.author-avatar img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.author-details {
  flex: 1;
}

.author-name {
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 5px;
}

.author-bio {
  color: #666;
  font-size: 0.95rem;
}

.article-cover {
  margin-bottom: 40px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.article-cover img {
  width: 100%;
  height: auto;
  display: block;
}

.article-content {
  max-width: 800px;
  margin: 0 auto;
}

.article-excerpt {
  font-size: 1.2rem;
  line-height: 1.8;
  color: #555;
  margin-bottom: 40px;
  padding: 25px;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #3498db;
}

.article-body {
  margin-bottom: 50px;
}

.content-section {
  margin-bottom: 40px;
}

.section-title {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #eee;
}

.paragraph {
  line-height: 1.8;
  margin-bottom: 20px;
  color: #444;
}

.code-block {
  background: #2c3e50;
  color: #ecf0f1;
  padding: 20px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 25px 0;
  font-family: 'Courier New', monospace;
  font-size: 0.95rem;
  line-height: 1.5;
}

.code-block code {
  display: block;
  white-space: pre;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 50px;
  padding-top: 30px;
  border-top: 1px solid #eee;
}

.tag {
  background: #f1f8ff;
  color: #0366d6;
  padding: 6px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  border: 1px solid #d1e5ff;
}

.article-footer {
  max-width: 800px;
  margin: 0 auto;
}

.share-section {
  text-align: center;
  margin-bottom: 50px;
  padding: 30px;
  background: #f8f9fa;
  border-radius: 10px;
}

.share-title {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 20px;
}

.share-buttons {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.share-btn {
  width: 50px;
  height: 50px;
  border: none;
  background: white;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
}

.share-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.15);
}

.article-navigation {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

.nav-link {
  padding: 25px;
  background: white;
  border-radius: 10px;
  text-decoration: none;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  transition: transform 0.3s, box-shadow 0.3s;
  display: block;
}

.nav-link:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.nav-link.prev {
  text-align: left;
}

.nav-link.next {
  text-align: right;
}

.nav-label {
  display: block;
  color: #999;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.nav-title {
  display: block;
  color: #2c3e50;
  font-weight: 500;
  line-height: 1.4;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .article-title {
    font-size: 2rem;
  }
  
  .article-meta {
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .article-navigation {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .nav-link {
    padding: 20px;
  }
  
  .code-block {
    padding: 15px;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .article-title {
    font-size: 1.7rem;
  }
  
  .section-title {
    font-size: 1.5rem;
  }
  
  .article-excerpt {
    font-size: 1.1rem;
    padding: 20px;
  }
  
  .author-info {
    flex-direction: column;
    text-align: center;
  }
  
  .share-buttons {
    flex-wrap: wrap;
  }
}
</style>