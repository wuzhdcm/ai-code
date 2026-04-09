<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <h1>欢迎来到Starry的个人博客</h1>
        <p>分享技术、记录生活、探索新知</p>
        <router-link to="/articles" class="hero-btn">浏览文章</router-link>
      </div>
    </section>

    <section class="featured-posts">
      <h2>精选文章</h2>
      <div class="posts-grid">
        <div v-for="post in featuredPosts" :key="post.id" class="post-card">
          <img :src="post.image" :alt="post.title" class="post-image">
          <div class="post-content">
            <span class="post-category">{{ post.category }}</span>
            <h3>{{ post.title }}</h3>
            <p>{{ post.excerpt }}</p>
            <div class="post-meta">
              <span><i class="far fa-calendar"></i> {{ post.date }}</span>
              <span><i class="far fa-clock"></i> {{ post.readTime }}</span>
            </div>
            <router-link :to="`/article/${post.id}`" class="read-more">阅读全文</router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="about-preview">
      <div class="about-content">
        <h2>关于博主</h2>
        <p>热爱技术的前端开发者，专注于现代 Web 技术的研究与实践。在这里分享我的学习心得和技术经验。</p>
        <router-link to="/about" class="about-btn">了解更多</router-link>
      </div>
      <div class="about-image">
        <img src="https://picsum.photos/400/300?random=6" alt="关于博主">
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getRecentPosts } from '@/utils/blogData'

const featuredPosts = ref(getRecentPosts(3))
</script>

<style>
.home {
  padding: 20px 0;
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 20px;
  text-align: center;
  border-radius: 10px;
  margin-bottom: 60px;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.hero p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
}

.hero-btn {
  display: inline-block;
  background: white;
  color: #667eea;
  padding: 12px 30px;
  border-radius: 25px;
  text-decoration: none;
  font-weight: bold;
  transition: transform 0.3s ease;
}

.hero-btn:hover {
  transform: translateY(-2px);
}

.featured-posts {
  margin-bottom: 60px;
}

.featured-posts h2 {
  text-align: center;
  margin-bottom: 40px;
  font-size: 2rem;
  color: #333;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.post-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.post-card:hover {
  transform: translateY(-5px);
}

.post-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.post-content {
  padding: 20px;
}

.post-category {
  display: inline-block;
  background: #667eea;
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.post-content h3 {
  margin: 10px 0;
  font-size: 1.3rem;
  color: #333;
}

.post-content p {
  color: #666;
  margin-bottom: 15px;
  line-height: 1.5;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 15px;
}

.post-meta i {
  margin-right: 5px;
}

.read-more {
  color: #667eea;
  text-decoration: none;
  font-weight: bold;
  display: inline-block;
  transition: color 0.3s ease;
}

.read-more:hover {
  color: #764ba2;
}

.about-preview {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.about-content h2 {
  margin-bottom: 20px;
  color: #333;
}

.about-content p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 25px;
}

.about-btn {
  display: inline-block;
  background: #667eea;
  color: white;
  padding: 10px 25px;
  border-radius: 25px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.3s ease;
}

.about-btn:hover {
  background: #764ba2;
}

.about-image img {
  width: 100%;
  border-radius: 10px;
}

@media (max-width: 768px) {
  .hero {
    padding: 50px 20px;
  }
  
  .hero h1 {
    font-size: 2rem;
  }
  
  .posts-grid {
    grid-template-columns: 1fr;
  }
  
  .about-preview {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .about-image {
    order: -1;
  }
}
</style>