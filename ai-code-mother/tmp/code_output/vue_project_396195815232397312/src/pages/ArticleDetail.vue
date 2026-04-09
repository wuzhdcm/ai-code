<template>
  <div class="article-detail">
    <div v-if="post" class="article-container">
      <div class="article-header">
        <img :src="post.image" :alt="post.title" class="article-hero">
        <div class="article-info">
          <h1>{{ post.title }}</h1>
          <div class="article-meta">
            <span><i class="far fa-user"></i> {{ post.author }}</span>
            <span><i class="far fa-calendar"></i> {{ post.date }}</span>
            <span><i class="far fa-clock"></i> {{ post.readTime }}</span>
            <span class="category">{{ post.category }}</span>
          </div>
          <div class="article-tags">
            <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
      </div>

      <div class="article-content">
        <p>{{ post.content }}</p>
        
        <div class="additional-content">
          <h3>扩展阅读</h3>
          <p>本文介绍了现代前端开发的核心概念。在实际开发中，建议结合具体项目实践，不断探索和学习新技术。</p>
          <p>技术更新迭代很快，保持学习的态度和热情是每个开发者必备的素质。希望这篇文章能为你带来启发和帮助。</p>
        </div>
      </div>

      <div class="article-navigation">
        <router-link to="/articles" class="back-btn">
          <i class="fas fa-arrow-left"></i> 返回文章列表
        </router-link>
      </div>
    </div>

    <div v-else class="not-found">
      <h2>文章未找到</h2>
      <p>抱歉，您要查找的文章不存在或已被删除。</p>
      <router-link to="/articles" class="back-btn">返回文章列表</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getPostById } from '@/utils/blogData'

const route = useRoute()
const post = ref(null)

onMounted(() => {
  post.value = getPostById(route.params.id)
})
</script>

<style>
.article-detail {
  padding: 20px 0;
}

.article-container {
  max-width: 800px;
  margin: 0 auto;
}

.article-header {
  margin-bottom: 40px;
}

.article-hero {
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 30px;
}

.article-info h1 {
  font-size: 2.2rem;
  color: #333;
  margin-bottom: 20px;
  line-height: 1.3;
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 20px;
  color: #666;
  font-size: 0.95rem;
}

.article-meta i {
  margin-right: 5px;
  color: #667eea;
}

.article-meta .category {
  background: #667eea;
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 0.9rem;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag {
  background: #f0f2ff;
  color: #667eea;
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 0.9rem;
}

.article-content {
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  margin-bottom: 40px;
}

.article-content p {
  color: #444;
  line-height: 1.8;
  margin-bottom: 20px;
  font-size: 1.05rem;
}

.additional-content {
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #eee;
}

.additional-content h3 {
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
}

.article-navigation {
  text-align: center;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #667eea;
  color: white;
  padding: 12px 25px;
  border-radius: 25px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.3s ease;
}

.back-btn:hover {
  background: #764ba2;
}

.not-found {
  text-align: center;
  padding: 60px 20px;
}

.not-found h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 2rem;
}

.not-found p {
  color: #666;
  margin-bottom: 30px;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .article-hero {
    height: 250px;
  }
  
  .article-info h1 {
    font-size: 1.8rem;
  }
  
  .article-content {
    padding: 25px;
  }
  
  .article-meta {
    gap: 15px;
  }
}
</style>