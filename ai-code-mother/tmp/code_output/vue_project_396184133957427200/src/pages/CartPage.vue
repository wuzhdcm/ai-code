<template>
  <div class="cart-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">购物车</h1>
        <p class="page-description">
          查看您选择的商品，确认订单信息
        </p>
      </div>

      <!-- 购物车内容 -->
      <div class="cart-content">
        <div v-if="cartItems.length === 0" class="empty-cart">
          <div class="empty-cart-icon">🛒</div>
          <h2 class="empty-cart-title">购物车是空的</h2>
          <p class="empty-cart-description">
            快去挑选一些心仪的商品吧！
          </p>
          <router-link to="/products" class="btn empty-cart-btn">
            去购物
          </router-link>
        </div>

        <div v-else class="cart-with-items">
          <!-- 商品列表 -->
          <div class="cart-items-section">
            <div class="cart-items-header">
              <h2 class="cart-items-title">商品清单</h2>
              <button @click="clearCart" class="clear-cart-btn">
                清空购物车
              </button>
            </div>

            <div class="cart-items-list">
              <div 
                v-for="item in cartItems" 
                :key="item.id" 
                class="cart-item"
              >
                <div class="cart-item-image">
                  <img :src="item.image" :alt="item.name">
                </div>
                
                <div class="cart-item-info">
                  <h3 class="cart-item-name">{{ item.name }}</h3>
                  <p class="cart-item-description">{{ item.description }}</p>
                  <div class="cart-item-category">{{ item.category }}</div>
                </div>

                <div class="cart-item-quantity">
                  <button 
                    @click="decreaseQuantity(item.id)"
                    class="quantity-btn"
                    :disabled="item.quantity <= 1"
                  >
                    -
                  </button>
                  <span class="quantity-value">{{ item.quantity }}</span>
                  <button 
                    @click="increaseQuantity(item.id)"
                    class="quantity-btn"
                  >
                    +
                  </button>
                </div>

                <div class="cart-item-price">
                  <div class="item-total-price">
                    ¥{{ (item.price * item.quantity).toFixed(2) }}
                  </div>
                  <div class="item-unit-price">
                    单价：¥{{ item.price }}
                  </div>
                </div>

                <button 
                  @click="removeItem(item.id)"
                  class="remove-item-btn"
                >
                  删除
                </button>
              </div>
            </div>
          </div>

          <!-- 订单摘要 -->
          <div class="order-summary-section">
            <div class="order-summary-card">
              <h2 class="order-summary-title">订单摘要</h2>
              
              <div class="summary-details">
                <div class="summary-row">
                  <span>商品数量</span>
                  <span>{{ totalItems }} 件</span>
                </div>
                
                <div class="summary-row">
                  <span>商品总价</span>
                  <span>¥{{ subtotal.toFixed(2) }}</span>
                </div>
                
                <div class="summary-row">
                  <span>运费</span>
                  <span v-if="subtotal >= 99">免运费</span>
                  <span v-else>¥10.00</span>
                </div>
                
                <div class="summary-divider"></div>
                
                <div class="summary-row total-row">
                  <span>总计</span>
                  <span class="total-amount">¥{{ totalAmount.toFixed(2) }}</span>
                </div>
              </div>

              <div class="shipping-note">
                <span>📦</span>
                <span v-if="subtotal >= 99">
                  您的订单已满足免运费条件
                </span>
                <span v-else>
                  再消费 ¥{{ (99 - subtotal).toFixed(2) }} 即可免运费
                </span>
              </div>

              <button @click="checkout" class="checkout-btn">
                去结算
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from '../utils/store'

const { store, updateQuantity, removeFromCart, clearCart, getCartTotal } = useStore()

// 购物车商品
const cartItems = computed(() => store.cart)

// 商品总数
const totalItems = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.quantity, 0)
})

// 商品小计
const subtotal = computed(() => getCartTotal())

// 运费
const shippingFee = computed(() => {
  return subtotal.value >= 99 ? 0 : 10
})

// 总金额
const totalAmount = computed(() => {
  return subtotal.value + shippingFee.value
})

// 增加数量
const increaseQuantity = (productId) => {
  const item = cartItems.value.find(item => item.id === productId)
  if (item) {
    updateQuantity(productId, item.quantity + 1)
  }
}

// 减少数量
const decreaseQuantity = (productId) => {
  const item = cartItems.value.find(item => item.id === productId)
  if (item && item.quantity > 1) {
    updateQuantity(productId, item.quantity - 1)
  }
}

// 删除商品
const removeItem = (productId) => {
  removeFromCart(productId)
}

// 清空购物车
const clearCartHandler = () => {
  if (confirm('确定要清空购物车吗？')) {
    clearCart()
  }
}

// 结算
const checkout = () => {
  alert(`订单提交成功！总金额：¥${totalAmount.value.toFixed(2)}`)
  clearCart()
}
</script>

<style scoped>
.cart-page {
  padding: 2rem 0 4rem;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 1rem;
}

.page-description {
  color: #666;
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
}

/* 空购物车 */
.empty-cart {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.empty-cart-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
}

.empty-cart-title {
  font-size: 1.75rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
}

.empty-cart-description {
  color: #666;
  margin-bottom: 2rem;
}

.empty-cart-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 500;
  border-radius: 8px;
  text-decoration: none;
  display: inline-block;
}

.empty-cart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

/* 有商品的购物车 */
.cart-with-items {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.cart-items-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.cart-items-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
}

.clear-cart-btn {
  background: none;
  border: 1px solid #e53e3e;
  color: #e53e3e;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
}

.clear-cart-btn:hover {
  background: #fed7d7;
}

/* 购物车商品列表 */
.cart-items-section {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.cart-items-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 2fr 150px 120px auto;
  gap: 1.5rem;
  align-items: center;
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  transition: border-color 0.2s;
}

.cart-item:hover {
  border-color: #667eea;
}

.cart-item-image {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
}

.cart-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-item-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.cart-item-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.cart-item-description {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.4;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cart-item-category {
  display: inline-block;
  background: #f8fafc;
  color: #667eea;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

/* 数量选择器 */
.cart-item-quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-btn {
  width: 32px;
  height: 32px;
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 6px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s;
}

.quantity-btn:hover:not(:disabled) {
  background: #f8fafc;
  border-color: #667eea;
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity-value {
  min-width: 40px;
  text-align: center;
  font-weight: 500;
}

/* 价格 */
.cart-item-price {
  text-align: right;
}

.item-total-price {
  font-size: 1.25rem;
  font-weight: bold;
  color: #ff4757;
  margin-bottom: 0.25rem;
}

.item-unit-price {
  color: #666;
  font-size: 0.9rem;
}

/* 删除按钮 */
.remove-item-btn {
  background: none;
  border: 1px solid #e2e8f0;
  color: #666;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
}

.remove-item-btn:hover {
  background: #fed7d7;
  border-color: #e53e3e;
  color: #e53e3e;
}

/* 订单摘要 */
.order-summary-section {
  position: sticky;
  top: 2rem;
  height: fit-content;
}

.order-summary-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.order-summary-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1.5rem;
}

.summary-details {
  margin-bottom: 1.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  color: #4a5568;
}

.summary-divider {
  height: 1px;
  background: #e2e8f0;
  margin: 1rem 0;
}

.total-row {
  font-size: 1.25rem;
  font-weight: bold;
  color: #333;
}

.total-amount {
  color: #ff4757;
  font-size: 1.5rem;
}

.shipping-note {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: #f0f9ff;
  border-radius: 8px;
  color: #0369a1;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}

.checkout-btn {
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.checkout-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

@media (max-width: 1024px) {
  .cart-with-items {
    grid-template-columns: 1fr;
  }
  
  .order-summary-section {
    position: static;
  }
}

@media (max-width: 768px) {
  .cart-item {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .cart-item-image {
    width: 100%;
    height: 200px;
  }
  
  .cart-item-quantity {
    justify-content: center;
  }
  
  .cart-item-price {
    text-align: center;
  }
  
  .page-title {
    font-size: 2rem;
  }
}
</style>