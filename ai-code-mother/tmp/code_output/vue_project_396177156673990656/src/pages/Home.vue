<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">记录思考与成长</h1>
        <p class="hero-subtitle">分享前端技术、设计理念和个人思考</p>
        <router-link to="/articles" class="hero-button">浏览文章</router-link>
      </div>
    </section>

    <section class="featured-section">
      <h2 class="section-title">精选文章</h2>
      <div class="articles-grid">
        <ArticleCard 
          v-for="article in featuredArticles" 
          :key="article.id" 
          :article="article" 
        />
      </div>
    </section>

    <section class="about-preview">
      <div class="about-content">
        <h2 class="section-title">关于作者</h2>
        <p>一名热爱技术的前端开发者，专注于现代 Web 技术的研究和实践。在这里分享学习心得、技术见解和个人成长。</p>
        <router-link to="/about" class="about-link">了解更多 →</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import ArticleCard from '../components/ArticleCard.vue'
import { featuredArticles } from '../utils/data.js'
</script>

<style scoped>
.home {
  padding-bottom: 3rem;
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
  padding: 4rem 1rem;
  border-radius: 10px;
  margin-bottom: 3rem;
}

.hero-content {
  max-width: 600px;
  margin: 0 auto;
}

.hero-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-weight: bold;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-button {
  display: inline-block;
  background: white;
  color: #667eea;
  padding: 0.75rem 2rem;
  border-radius: 30px;
  text-decoration: none;
  font-weight: bold;
  transition: transform 0.3s, box-shadow 0.3s;
}

.hero-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

.section-title {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.about-preview {
  background: #f8f9fa;
  padding: 3rem;
  border-radius: 10px;
  text-align: center;
}

.about-content {
  max-width: 600px;
  margin: 0 auto;
}

.about-content p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #555;
  margin-bottom: 1.5rem;
}

.about-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  font-size: 1.1rem;
}

.about-link:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .hero {
    padding: 3rem 1rem;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .articles-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .about-preview {
    padding: 2rem 1rem;
  }
}
</style>