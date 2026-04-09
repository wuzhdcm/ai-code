import { reactive } from 'vue'

// 模拟商品数据
const products = [
  {
    id: 1,
    name: '无线蓝牙耳机',
    description: '高保真音质，降噪功能强大，续航时间长',
    price: 299,
    category: '电子产品',
    image: 'https://picsum.photos/400/300?random=1',
    stock: 50
  },
  {
    id: 2,
    name: '智能手表',
    description: '健康监测，运动追踪，防水设计',
    price: 899,
    category: '电子产品',
    image: 'https://picsum.photos/400/300?random=2',
    stock: 30
  },
  {
    id: 3,
    name: '笔记本电脑',
    description: '高性能处理器，轻薄便携，长续航',
    price: 5999,
    category: '电子产品',
    image: 'https://picsum.photos/400/300?random=3',
    stock: 15
  },
  {
    id: 4,
    name: '运动水壶',
    description: '不锈钢材质，保温保冷，便携设计',
    price: 89,
    category: '生活用品',
    image: 'https://picsum.photos/400/300?random=4',
    stock: 100
  },
  {
    id: 5,
    name: '瑜伽垫',
    description: '防滑设计，加厚材质，环保材料',
    price: 159,
    category: '运动健身',
    image: 'https://picsum.photos/400/300?random=5',
    stock: 80
  },
  {
    id: 6,
    name: '咖啡机',
    description: '全自动操作，多种咖啡模式，快速加热',
    price: 1299,
    category: '厨房电器',
    image: 'https://picsum.photos/400/300?random=6',
    stock: 25
  }
]

// 应用状态存储
const store = reactive({
  products: products,
  cart: [],
  featuredProducts: products.slice(0, 3) // 首页推荐商品
})

// 购物车操作
const addToCart = (product, quantity = 1) => {
  const existingItem = store.cart.find(item => item.id === product.id)
  
  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    store.cart.push({
      ...product,
      quantity: quantity
    })
  }
}

const removeFromCart = (productId) => {
  const index = store.cart.findIndex(item => item.id === productId)
  if (index !== -1) {
    store.cart.splice(index, 1)
  }
}

const updateCartItemQuantity = (productId, quantity) => {
  const item = store.cart.find(item => item.id === productId)
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      item.quantity = quantity
    }
  }
}

const clearCart = () => {
  store.cart = []
}

// 计算购物车总价
const getCartTotal = () => {
  return store.cart.reduce((total, item) => total + (item.price * item.quantity), 0)
}

export function useStore() {
  return {
    store,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
    getCartTotal
  }
}