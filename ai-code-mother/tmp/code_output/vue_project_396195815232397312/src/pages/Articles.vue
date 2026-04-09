<template>
  <div class="articles">
    <div class="page-header">
      <h1>所有文章</h1>
      <p>探索技术世界，发现新知</p>
    </div>

    <div class="articles-grid">
      <div v-for="post in posts" :key="post.id" class="article-card">
        <img :src="post.image" :alt="post.title" class="article-image">
        <div class="article-content">
          <div class="article-header">
            <span class="article-category">{{ post.category }}</span>
            <span class="article-date">{{ post.date }}</span>
          </div>
          <h2>{{ post.title }}</h2>
          <p class="article-excerpt">{{ post.excerpt }}</p>
          <div class="article-footer">
            <div class="article-tags">
              <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
            <div class="article-meta">
              <span><i class="far fa-user"></i> {{ post.author }}</span>
              <span><i class="far fa-clock"></i> {{ post.readTime }}</span>
            </div>
          </div>
          <router-link :to="`/article/${post.id}`" class="article-link">阅读全文 →</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { blogPosts } from '@/utils/blogData'

const posts = ref(blogPosts)
</script>

<style>
.articles {
  padding: 20px 0;
}

.page-header {
  text-align: center;
  margin-bottom: 50px;
}

.page-header h1 {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 10px;
}

.page-header p {
  color: #666;
  font-size: 1.1rem;
}

.articles-grid {
  display: grid;
  gap: 40px;
}

.article-card {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 30px;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.article-card:hover {
  transform: translateY(-5px);
}

.article-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.article-content {
  padding: 25px;
  display: flex;
  flex-direction: column;
}

.article-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.article-category {
  background: #667eea;
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 0.9rem;
}

.article-date {
  color: #888;
  font-size: 0.9rem;
}

.article-content h2 {
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 15px;
  line-height: 1.3;
}

.article-excerpt {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
  flex: 1;
}

.article-footer {
  margin-bottom: 20px;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.tag {
  background: #f0f2ff;
  color: #667eea;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.85rem;
}

.article-meta {
  display: flex;
  gap: 20px;
  color: #888;
  font-size: 0.9rem;
}

.article-meta i {
  margin-right: 5px;
}

.article-link {
  color: #667eea;
  text-decoration: none;
  font-weight: bold;
  font-size: 1rem;
  transition: color 0.3s ease;
  align-self: flex-start;
}

.article-link:hover {
  color: #764ba2;
}

@media (max-width: 992px) {
  .article-card {
    grid-template-columns: 1fr;
  }
  
  .article-image {
    height: 200px;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }
  
  .article-content {
    padding: 20px;
  }
  
  .article-content h2 {
    font-size: 1.3rem;
  }
}
</style>