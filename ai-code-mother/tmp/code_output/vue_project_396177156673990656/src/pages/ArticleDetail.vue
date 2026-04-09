<template>
  <div class="article-detail">
    <div class="article-header">
      <div class="article-meta">
        <span class="article-category">{{ article.category }}</span>
        <span class="article-date">{{ article.date }}</span>
        <span class="article-read-time">{{ article.readTime }}</span>
      </div>
      <h1 class="article-title">{{ article.title }}</h1>
      <div class="article-author">
        <span>作者：{{ article.author }}</span>
      </div>
    </div>

    <div class="article-image">
      <img :src="article.image" :alt="article.title" />
    </div>

    <div class="article-content">
      <p>{{ article.content }}</p>
      
      <div class="content-section">
        <h2>文章要点</h2>
        <ul>
          <li>深入理解核心概念</li>
          <li>掌握最佳实践方法</li>
          <li>学习实际应用案例</li>
          <li>提升开发效率技巧</li>
        </ul>
      </div>

      <div class="content-section">
        <h2>总结</h2>
        <p>通过本文的学习，相信你已经对相关技术有了更深入的理解。技术学习是一个持续的过程，重要的是保持好奇心和实践精神。希望这篇文章能为你的技术成长之路提供一些帮助。</p>
      </div>
    </div>

    <div class="article-footer">
      <router-link to="/articles" class="back-link">← 返回文章列表</router-link>
      <div class="share-section">
        <span>分享文章：</span>
        <button class="share-button">Twitter</button>
        <button class="share-button">LinkedIn</button>
        <button class="share-button">微信</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { articles } from '../utils/data.js'

const route = useRoute()
const articleId = parseInt(route.params.id)

const article = computed(() => {
  return articles.find(article => article.id === articleId) || articles[0]
})
</script>

<style scoped>
.article-detail {
  max-width: 800px;
  margin: 0 auto;
  padding-bottom: 3rem;
}

.article-header {
  margin-bottom: 2rem;
}

.article-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.article-category {
  background: #e8f4fc;
  color: #3498db;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-weight: 500;
}

.article-date,
.article-read-time {
  color: #666;
  font-size: 0.9rem;
}

.article-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.article-author {
  color: #666;
  font-size: 1rem;
}

.article-image {
  margin-bottom: 2rem;
  border-radius: 10px;
  overflow: hidden;
}

.article-image img {
  width: 100%;
  height: 400px;
  object-fit: cover;
}

.article-content {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #333;
}

.article-content p {
  margin-bottom: 1.5rem;
}

.content-section {
  margin: 2.5rem 0;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.content-section h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.content-section ul {
  list-style: none;
  padding-left: 1rem;
}

.content-section li {
  margin-bottom: 0.5rem;
  position: relative;
  padding-left: 1.5rem;
}

.content-section li:before {
  content: "•";
  color: #3498db;
  position: absolute;
  left: 0;
}

.article-footer {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.back-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
}

.back-link:hover {
  text-decoration: underline;
}

.share-section {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.share-button {
  background: #f0f2f5;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
}

.share-button:hover {
  background: #e4e6e9;
}

@media (max-width: 768px) {
  .article-title {
    font-size: 2rem;
  }
  
  .article-image img {
    height: 300px;
  }
  
  .article-content {
    font-size: 1rem;
  }
  
  .article-footer {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .share-section {
    margin-top: 1rem;
  }
}
</style>