<template>
  <div class="product-card">
    <!-- 商品图片 -->
    <div class="product-image">
      <img :src="product.image" :alt="product.name" />
      <div v-if="product.stock <= 10 && product.stock > 0" class="stock-badge">
        仅剩 {{ product.stock }} 件
      </div>
      <div v-if="product.stock === 0" class="out-of-stock-badge">
        已售罄
      </div>
    </div>

    <!-- 商品信息 -->
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>
      
      <div class="product-meta">
        <span class="product-category">{{ product.category }}</span>
        <span class="product-stock" :class="{ 'low-stock': product.stock <= 10 }">
          库存: {{ product.stock }}
        </span>
      </div>

      <!-- 价格和操作 -->
      <div class="product-footer">
        <div class="product-price">
          <span class="price">¥{{ product.price }}</span>
        </div>
        
        <button 
          class="add-to-cart-btn" 
          @click="addToCart"
          :disabled="product.stock === 0"
          :class="{ 'disabled': product.stock === 0 }"
        >
          {{ product.stock === 0 ? '已售罄' : '加入购物车' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useStore } from '../utils/store.js'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const { addToCart: addToCartStore } = useStore()

const addToCart = () => {
  if (props.product.stock > 0) {
    addToCartStore(props.product, 1)
  }
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
}

.product-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.stock-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: #f56565;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
}

.out-of-stock-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: #718096;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
}

.product-info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.product-description {
  color: #718096;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
  flex: 1;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.875rem;
}

.product-category {
  background: #e2e8f0;
  color: #4a5568;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
}

.product-stock {
  color: #48bb78;
}

.product-stock.low-stock {
  color: #f56565;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.product-price {
  display: flex;
  align-items: baseline;
}

.price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
}

.add-to-cart-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.add-to-cart-btn:hover:not(.disabled) {
  background: #5a67d8;
}

.add-to-cart-btn.disabled {
  background: #cbd5e0;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .product-image {
    height: 180px;
  }
  
  .product-info {
    padding: 1rem;
  }
  
  .product-name {
    font-size: 1.125rem;
  }
  
  .price {
    font-size: 1.25rem;
  }
  
  .add-to-cart-btn {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }
}
</style>