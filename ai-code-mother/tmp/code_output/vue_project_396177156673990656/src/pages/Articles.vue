<template>
  <div class="articles-page">
    <div class="page-header">
      <h1 class="page-title">所有文章</h1>
      <p class="page-subtitle">探索技术、设计和思考的深度内容</p>
    </div>

    <div class="articles-container">
      <ArticleCard 
        v-for="article in articles" 
        :key="article.id" 
        :article="article" 
      />
    </div>

    <div class="categories-section">
      <h2 class="section-title">文章分类</h2>
      <div class="categories-grid">
        <div class="category-card" v-for="category in categories" :key="category">
          <h3>{{ category }}</h3>
          <p>{{ getCategoryCount(category) }} 篇文章</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ArticleCard from '../components/ArticleCard.vue'
import { articles } from '../utils/data.js'

const categories = computed(() => {
  const uniqueCategories = new Set(articles.map(article => article.category))
  return Array.from(uniqueCategories)
})

const getCategoryCount = (category) => {
  return articles.filter(article => article.category === category).length
}
</script>

<style scoped>
.articles-page {
  padding-bottom: 3rem;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.page-subtitle {
  color: #666;
  font-size: 1.1rem;
}

.articles-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.categories-section {
  background: #f8f9fa;
  padding: 3rem;
  border-radius: 10px;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.category-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.category-card:hover {
  transform: translateY(-5px);
}

.category-card h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.category-card p {
  color: #666;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .articles-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .categories-section {
    padding: 2rem 1rem;
  }
  
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .categories-grid {
    grid-template-columns: 1fr;
  }
}
</style>