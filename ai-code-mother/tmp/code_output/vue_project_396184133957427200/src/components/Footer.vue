<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <!-- 公司信息 -->
        <div class="footer-section">
          <h3 class="footer-title">简易商城</h3>
          <p class="footer-description">
            为您提供优质的在线购物体验，精选各类商品，满足您的日常需求。
          </p>
          <div class="footer-contact">
            <p>📧 contact@example.com</p>
            <p>📞 400-123-4567</p>
          </div>
        </div>

        <!-- 快速链接 -->
        <div class="footer-section">
          <h3 class="footer-title">快速链接</h3>
          <ul class="footer-links">
            <li><router-link to="/" class="footer-link">首页</router-link></li>
            <li><router-link to="/products" class="footer-link">所有商品</router-link></li>
            <li><router-link to="/cart" class="footer-link">购物车</router-link></li>
          </ul>
        </div>

        <!-- 服务支持 -->
        <div class="footer-section">
          <h3 class="footer-title">服务支持</h3>
          <ul class="footer-links">
            <li><a href="#" class="footer-link">常见问题</a></li>
            <li><a href="#" class="footer-link">配送政策</a></li>
            <li><a href="#" class="footer-link">退换货政策</a></li>
            <li><a href="#" class="footer-link">隐私政策</a></li>
          </ul>
        </div>

        <!-- 关注我们 -->
        <div class="footer-section">
          <h3 class="footer-title">关注我们</h3>
          <div class="social-links">
            <a href="#" class="social-link">微信</a>
            <a href="#" class="social-link">微博</a>
            <a href="#" class="social-link">抖音</a>
          </div>
          <p class="newsletter-text">
            订阅我们的新闻通讯，获取最新优惠信息
          </p>
        </div>
      </div>

      <!-- 版权信息 -->
      <div class="footer-bottom">
        <p class="copyright">
          © 2023 简易商城. 保留所有权利.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #2d3748;
  color: white;
  padding: 3rem 0 1.5rem;
  margin-top: auto;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.5rem;
}

.footer-description {
  color: #cbd5e0;
  line-height: 1.6;
  font-size: 0.9rem;
}

.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-contact p {
  color: #cbd5e0;
  font-size: 0.9rem;
  margin: 0;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-link {
  color: #cbd5e0;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.footer-link:hover {
  color: white;
}

.social-links {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.social-link {
  color: #cbd5e0;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.social-link:hover {
  color: white;
}

.newsletter-text {
  color: #cbd5e0;
  font-size: 0.9rem;
  line-height: 1.6;
}

.footer-bottom {
  border-top: 1px solid #4a5568;
  padding-top: 1.5rem;
  text-align: center;
}

.copyright {
  color: #a0aec0;
  font-size: 0.9rem;
  margin: 0;
}

@media (max-width: 768px) {
  .footer {
    padding: 2rem 0 1rem;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>