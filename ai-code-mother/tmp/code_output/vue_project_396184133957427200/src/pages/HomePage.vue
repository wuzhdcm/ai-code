<template>
  <div class="home-page">
    <!-- 英雄区域 -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">发现优质商品</h1>
          <p class="hero-description">
            精选各类优质商品，为您提供便捷的在线购物体验
          </p>
          <router-link to="/products" class="btn hero-btn">立即选购</router-link>
        </div>
      </div>
    </section>

    <!-- 特色商品 -->
    <section class="featured-section">
      <div class="container">
        <h2 class="section-title">特色推荐</h2>
        <div class="products-grid">
          <ProductCard 
            v-for="product in featuredProducts" 
            :key="product.id" 
            :product="product" 
          />
        </div>
      </div>
    </section>

    <!-- 服务特色 -->
    <section class="features-section">
      <div class="container">
        <h2 class="section-title">我们的优势</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🚚</div>
            <h3 class="feature-title">快速配送</h3>
            <p class="feature-description">
              全国主要城市次日达，确保您尽快收到商品
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🛡️</div>
            <h3 class="feature-title">品质保证</h3>
            <p class="feature-description">
              所有商品均经过严格筛选，确保质量可靠
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💳</div>
            <h3 class="feature-title">安全支付</h3>
            <p class="feature-description">
              支持多种支付方式，交易安全有保障
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📞</div>
            <h3 class="feature-title">客服支持</h3>
            <p class="feature-description">
              7×24小时在线客服，随时为您解决问题
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 热门分类 -->
    <section class="categories-section">
      <div class="container">
        <h2 class="section-title">热门分类</h2>
        <div class="categories-grid">
          <div class="category-card">
            <div class="category-image">
              <img src="https://picsum.photos/400/300?random=9" alt="电子产品">
            </div>
            <div class="category-content">
              <h3 class="category-title">电子产品</h3>
              <p class="category-count">12件商品</p>
            </div>
          </div>
          <div class="category-card">
            <div class="category-image">
              <img src="https://picsum.photos/400/300?random=10" alt="生活用品">
            </div>
            <div class="category-content">
              <h3 class="category-title">生活用品</h3>
              <p class="category-count">8件商品</p>
            </div>
          </div>
          <div class="category-card">
            <div class="category-image">
              <img src="https://picsum.photos/400/300?random=11" alt="运动健身">
            </div>
            <div class="category-content">
              <h3 class="category-title">运动健身</h3>
              <p class="category-count">6件商品</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from '../utils/store'
import ProductCard from '../components/ProductCard.vue'

const { getProducts } = useStore()

// 特色商品（取前4个）
const featuredProducts = computed(() => {
  return getProducts().slice(0, 4)
})
</script>

<style scoped>
.home-page {
  padding-bottom: 4rem;
}

/* 英雄区域 */
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
  margin-bottom: 4rem;
}

.hero-content {
  max-width: 600px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-description {
  font-size: 1.25rem;
  opacity: 0.9;
  margin-bottom: 2rem;
}

.hero-btn {
  background: white;
  color: #667eea;
  font-size: 1.1rem;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  font-weight: 600;
}

.hero-btn:hover {
  background: #f8fafc;
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

/* 通用标题 */
.section-title {
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin-bottom: 3rem;
}

/* 特色商品 */
.featured-section {
  padding: 4rem 0;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

/* 服务特色 */
.features-section {
  background: white;
  padding: 4rem 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  text-align: center;
  padding: 2rem;
  background: #f8fafc;
  border-radius: 12px;
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.75rem;
}

.feature-description {
  color: #666;
  line-height: 1.6;
}

/* 热门分类 */
.categories-section {
  padding: 4rem 0;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.category-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.category-card:hover {
  transform: translateY(-5px);
}

.category-image {
  height: 200px;
  overflow: hidden;
}

.category-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.category-card:hover .category-image img {
  transform: scale(1.05);
}

.category-content {
  padding: 1.5rem;
}

.category-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
}

.category-count {
  color: #667eea;
  font-weight: 500;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-description {
    font-size: 1.1rem;
  }
  
  .section-title {
    font-size: 1.5rem;
    margin-bottom: 2rem;
  }
  
  .hero-section,
  .featured-section,
  .features-section,
  .categories-section {
    padding: 3rem 0;
  }
  
  .products-grid,
  .features-grid,
  .categories-grid {
    grid-template-columns: 1fr;
  }
}
</style>