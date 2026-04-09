<template>
  <div class="product-detail-page">
    <div class="container">
      <!-- 返回按钮 -->
      <router-link to="/products" class="back-link">
        ← 返回商品列表
      </router-link>

      <div v-if="product" class="product-detail">
        <!-- 商品图片 -->
        <div class="product-image-container">
          <img :src="product.image" :alt="product.name" class="product-main-image">
        </div>

        <!-- 商品信息 -->
        <div class="product-info">
          <div class="product-header">
            <h1 class="product-name">{{ product.name }}</h1>
            <div class="product-category">{{ product.category }}</div>
          </div>

          <div class="product-price-section">
            <div class="product-price">¥{{ product.price }}</div>
            <div class="product-stock">库存充足</div>
          </div>

          <div class="product-description-section">
            <h3 class="section-title">商品描述</h3>
            <p class="product-description">{{ product.description }}</p>
          </div>

          <!-- 购买操作 -->
          <div class="product-actions">
            <div class="quantity-control">
              <label for="quantity" class="quantity-label">数量：</label>
              <div class="quantity-input-group">
                <button 
                  @click="decreaseQuantity" 
                  :disabled="quantity <= 1"
                  class="quantity-btn"
                >
                  -
                </button>
                <input 
                  type="number" 
                  id="quantity"
                  v-model.number="quantity"
                  min="1"
                  max="99"
                  class="quantity-input"
                >
                <button 
                  @click="increaseQuantity" 
                  :disabled="quantity >= 99"
                  class="quantity-btn"
                >
                  +
                </button>
              </div>
            </div>

            <div class="action-buttons">
              <button @click="addToCart" class="btn add-to-cart-btn">
                加入购物车
              </button>
              <router-link to="/cart" class="btn buy-now-btn">
                立即购买
              </router-link>
            </div>
          </div>

          <!-- 商品详情 -->
          <div class="product-details-section">
            <h3 class="section-title">商品详情</h3>
            <div class="details-list">
              <div class="detail-item">
                <span class="detail-label">商品编号：</span>
                <span class="detail-value">{{ product.id }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">商品分类：</span>
                <span class="detail-value">{{ product.category }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">发货时间：</span>
                <span class="detail-value">24小时内发货</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">配送方式：</span>
                <span class="detail-value">快递配送（全国包邮）</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 加载状态 -->
      <div v-else class="loading-state">
        <div class="loading-spinner"></div>
        <p>加载商品信息中...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from '../utils/store'

const route = useRoute()
const { getProductById, addToCart: addToCartStore } = useStore()

const product = ref(null)
const quantity = ref(1)

// 根据路由参数获取商品
onMounted(() => {
  const productId = route.params.id
  product.value = getProductById(productId)
})

// 增加数量
const increaseQuantity = () => {
  if (quantity.value < 99) {
    quantity.value++
  }
}

// 减少数量
const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

// 添加到购物车
const addToCart = () => {
  if (product.value) {
    addToCartStore(product.value, quantity.value)
    // 重置数量
    quantity.value = 1
  }
}
</script>

<style scoped>
.product-detail-page {
  padding: 2rem 0;
}

.back-link {
  display: inline-block;
  margin-bottom: 2rem;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.back-link:hover {
  color: #764ba2;
}

.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  background: white;
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.product-image-container {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.product-main-image {
  width: 100%;
  height: auto;
  display: block;
}

.product-header {
  margin-bottom: 1.5rem;
}

.product-name {
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
}

.product-category {
  display: inline-block;
  background: #e2e8f0;
  color: #4a5568;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.product-price-section {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e2e8f0;
}

.product-price {
  font-size: 2.5rem;
  font-weight: bold;
  color: #ff4757;
  margin-bottom: 0.5rem;
}

.product-stock {
  color: #38a169;
  font-weight: 500;
}

.product-description-section {
  margin-bottom: 2rem;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
}

.product-description {
  color: #666;
  line-height: 1.6;
}

.product-actions {
  margin-bottom: 3rem;
  padding: 2rem;
  background: #f8fafc;
  border-radius: 12px;
}

.quantity-control {
  margin-bottom: 1.5rem;
}

.quantity-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #4a5568;
}

.quantity-input-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-btn {
  width: 40px;
  height: 40px;
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 6px;
  font-size: 1.25rem;
  cursor: pointer;
  transition: all 0.2s;
}

.quantity-btn:hover:not(:disabled) {
  border-color: #667eea;
  color: #667eea;
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity-input {
  width: 80px;
  height: 40px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  text-align: center;
  font-size: 1rem;
  color: #333;
}

.quantity-input:focus {
  outline: none;
  border-color: #667eea;
}

.action-buttons {
  display: flex;
  gap: 1rem;
}

.add-to-cart-btn {
  flex: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.buy-now-btn {
  flex: 1;
  background: #ff4757;
  color: white;
  text-decoration: none;
  text-align: center;
}

.product-details-section {
  padding-top: 2rem;
  border-top: 1px solid #e2e8f0;
}

.details-list {
  display: grid;
  gap: 1rem;
}

.detail-item {
  display: flex;
  align-items: center;
}

.detail-label {
  min-width: 100px;
  font-weight: 500;
  color: #4a5568;
}

.detail-value {
  color: #333;
}

.loading-state {
  text-align: center;
  padding: 4rem 2rem;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 3px solid #e2e8f0;
  border-top-color: #667eea;
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .product-detail {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 1.5rem;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .product-price {
    font-size: 2rem;
  }
}
</style>