<template>
  <article class="article-card">
    <!-- 文章封面 -->
    <div class="article-cover">
      <img :src="article.cover" :alt="article.title" loading="lazy">
      <div class="article-category">
        {{ article.category }}
      </div>
    </div>

    <!-- 文章内容 -->
    <div class="article-content">
      <h3 class="article-title">
        <router-link :to="`/articles/${article.id}`" class="article-link">
          {{ article.title }}
        </router-link>
      </h3>
      
      <p class="article-excerpt">
        {{ article.excerpt }}
      </p>

      <!-- 文章元信息 -->
      <div class="article-meta">
        <div class="meta-item">
          <span class="meta-icon">📅</span>
          <span class="meta-text">{{ article.date }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-icon">⏱️</span>
          <span class="meta-text">{{ article.readTime }}</span>
        </div>
      </div>

      <!-- 阅读按钮 -->
      <router-link 
        :to="`/articles/${article.id}`" 
        class="read-more"
      >
        阅读全文 →
      </router-link>
    </div>
  </article>
</template>

<script setup>
defineProps({
  article: {
    type: Object,
    required: true
  }
})
</script>

<style>
.article-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.article-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

.article-cover {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.article-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.article-card:hover .article-cover img {
  transform: scale(1.05);
}

.article-category {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(52, 152, 219, 0.9);
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
}

.article-content {
  padding: 25px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.article-title {
  font-size: 1.4rem;
  margin-bottom: 15px;
  color: #2c3e50;
  line-height: 1.4;
}

.article-link {
  color: inherit;
  text-decoration: none;
  transition: color 0.3s;
}

.article-link:hover {
  color: #3498db;
}

.article-excerpt {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
  flex: 1;
}

.article-meta {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #777;
  font-size: 0.9rem;
}

.meta-icon {
  font-size: 1rem;
}

.read-more {
  display: inline-block;
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
  align-self: flex-start;
}

.read-more:hover {
  color: #2980b9;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .article-cover {
    height: 180px;
  }
  
  .article-content {
    padding: 20px;
  }
  
  .article-title {
    font-size: 1.3rem;
  }
}

@media (max-width: 480px) {
  .article-cover {
    height: 160px;
  }
  
  .article-content {
    padding: 15px;
  }
  
  .article-meta {
    flex-direction: column;
    gap: 10px;
  }
}
</style>