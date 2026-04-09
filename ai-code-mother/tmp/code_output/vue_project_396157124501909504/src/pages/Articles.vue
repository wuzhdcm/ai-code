<template>
  <div class="articles-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">所有文章</h1>
        <p class="page-subtitle">
          这里收录了所有的技术文章，涵盖前端开发、JavaScript、Vue.js 等多个领域
        </p>
      </div>

      <!-- 筛选和搜索 -->
      <div class="articles-controls">
        <div class="categories-filter">
          <button 
            v-for="category in categories" 
            :key="category.id"
            class="category-btn"
            :class="{ 'active': selectedCategory === category.id }"
            @click="selectCategory(category.id)"
          >
            {{ category.name }}
          </button>
        </div>
        
        <div class="search-box">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="搜索文章..."
            class="search-input"
          >
          <span class="search-icon">🔍</span>
        </div>
      </div>

      <!-- 文章列表 -->
      <div class="articles-list">
        <ArticleCard 
          v-for="article in filteredArticles" 
          :key="article.id"
          :article="article"
        />
      </div>

      <!-- 分页 -->
      <div class="pagination" v-if="totalPages > 1">
        <button 
          class="pagination-btn"
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
        >
          上一页
        </button>
        
        <div class="page-numbers">
          <button 
            v-for="page in visiblePages" 
            :key="page"
            class="page-number"
            :class="{ 'active': page === currentPage }"
            @click="goToPage(page)"
          >
            {{ page }}
          </button>
        </div>
        
        <button 
          class="pagination-btn"
          :disabled="currentPage === totalPages"
          @click="goToPage(currentPage + 1)"
        >
          下一页
        </button>
      </div>

      <!-- 空状态 -->
      <div class="empty-state" v-if="filteredArticles.length === 0">
        <div class="empty-icon">📝</div>
        <h3 class="empty-title">暂无相关文章</h3>
        <p class="empty-desc">尝试其他分类或搜索关键词</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ArticleCard from '@/components/ArticleCard.vue'

// 文章数据
const articles = ref([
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
  },
  {
    id: 4,
    title: 'TypeScript 类型系统详解',
    excerpt: '深入理解 TypeScript 的类型系统，包括泛型、条件类型和类型推断等高级特性。',
    cover: 'https://picsum.photos/400/250?random=4',
    category: 'TypeScript',
    date: '2024-01-05',
    readTime: '10分钟'
  },
  {
    id: 5,
    title: 'Vue Router 4 新特性',
    excerpt: '探索 Vue Router 4 的新特性和最佳实践，包括路由守卫和懒加载等。',
    cover: 'https://picsum.photos/400/250?random=5',
    category: 'Vue.js',
    date: '2024-01-03',
    readTime: '7分钟'
  },
  {
    id: 6,
    title: 'ES6+ 新特性实战',
    excerpt: '学习 ES6 及后续版本的新特性，包括箭头函数、解构赋值、Promise 等。',
    cover: 'https://picsum.photos/400/250?random=6',
    category: 'JavaScript',
    date: '2023-12-28',
    readTime: '9分钟'
  },
  {
    id: 7,
    title: '响应式设计最佳实践',
    excerpt: '移动优先的响应式设计策略，确保网站在所有设备上都有良好的体验。',
    cover: 'https://picsum.photos/400/250?random=7',
    category: 'CSS',
    date: '2023-12-25',
    readTime: '5分钟'
  },
  {
    id: 8,
    title: 'Vue3 性能优化技巧',
    excerpt: '提升 Vue3 应用性能的实用技巧，包括组件懒加载和状态管理优化。',
    cover: 'https://picsum.photos/400/250?random=8',
    category: 'Vue.js',
    date: '2023-12-20',
    readTime: '11分钟'
  }
])

// 分类数据
const categories = ref([
  { id: 'all', name: '全部' },
  { id: 'Vue.js', name: 'Vue.js' },
  { id: 'JavaScript', name: 'JavaScript' },
  { id: 'CSS', name: 'CSS' },
  { id: 'TypeScript', name: 'TypeScript' }
])

// 筛选状态
const selectedCategory = ref('all')
const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = 6

// 过滤文章
const filteredArticles = computed(() => {
  let result = articles.value

  // 按分类筛选
  if (selectedCategory.value !== 'all') {
    result = result.filter(article => article.category === selectedCategory.value)
  }

  // 按搜索词筛选
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(article => 
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query)
    )
  }

  // 分页
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return result.slice(start, end)
})

// 总页数
const totalPages = computed(() => {
  let result = articles.value

  if (selectedCategory.value !== 'all') {
    result = result.filter(article => article.category === selectedCategory.value)
  }

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(article => 
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query)
    )
  }

  return Math.ceil(result.length / pageSize)
})

// 可见页码
const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 5
  
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2))
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

// 选择分类
const selectCategory = (categoryId) => {
  selectedCategory.value = categoryId
  currentPage.value = 1
}

// 跳转到指定页
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<style>
.articles-page {
  padding: 40px 0 80px;
}

.page-header {
  text-align: center;
  margin-bottom: 50px;
}

.page-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 15px;
}

.page-subtitle {
  color: #666;
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.articles-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 20px;
}

.categories-filter {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.category-btn {
  padding: 8px 20px;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 25px;
  cursor: pointer;
  font-size: 0.95rem;
  color: #666;
  transition: all 0.3s;
}

.category-btn:hover {
  border-color: #3498db;
  color: #3498db;
}

.category-btn.active {
  background: #3498db;
  border-color: #3498db;
  color: white;
}

.search-box {
  position: relative;
  min-width: 250px;
}

.search-input {
  width: 100%;
  padding: 10px 15px 10px 40px;
  border: 2px solid #e0e0e0;
  border-radius: 25px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #3498db;
}

.search-icon {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
}

.articles-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 50px;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 50px;
}

.pagination-btn {
  padding: 10px 25px;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  color: #666;
  transition: all 0.3s;
}

.pagination-btn:hover:not(:disabled) {
  border-color: #3498db;
  color: #3498db;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 10px;
}

.page-number {
  width: 40px;
  height: 40px;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  color: #666;
  transition: all 0.3s;
}

.page-number:hover {
  border-color: #3498db;
  color: #3498db;
}

.page-number.active {
  background: #3498db;
  border-color: #3498db;
  color: white;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 20px;
  opacity: 0.5;
}

.empty-title {
  font-size: 1.8rem;
  color: #666;
  margin-bottom: 15px;
}

.empty-desc {
  color: #999;
  font-size: 1.1rem;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .articles-controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .categories-filter {
    justify-content: center;
  }
  
  .search-box {
    width: 100%;
  }
  
  .articles-list {
    grid-template-columns: 1fr;
  }
  
  .pagination {
    flex-direction: column;
    gap: 15px;
  }
  
  .page-numbers {
    order: 1;
  }
  
  .pagination-btn {
    order: 2;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 2rem;
  }
  
  .category-btn {
    padding: 6px 15px;
    font-size: 0.9rem;
  }
  
  .search-input {
    font-size: 0.95rem;
  }
}
</style>