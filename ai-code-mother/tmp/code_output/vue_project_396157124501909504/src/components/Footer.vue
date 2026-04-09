<template>
  <footer class="footer">
    <div class="container">
      <!-- 主要内容区域 -->
      <div class="footer-content">
        <!-- 网站信息 -->
        <div class="footer-section">
          <h3 class="footer-title">技术博客</h3>
          <p class="footer-desc">
            一个专注于前端技术分享的个人博客，记录学习与成长的点点滴滴。
          </p>
          <div class="social-icons">
            <a href="#" class="social-icon" aria-label="GitHub">GitHub</a>
            <a href="#" class="social-icon" aria-label="Twitter">Twitter</a>
            <a href="#" class="social-icon" aria-label="掘金">掘金</a>
            <a href="#" class="social-icon" aria-label="邮箱">邮箱</a>
          </div>
        </div>

        <!-- 快速链接 -->
        <div class="footer-section">
          <h3 class="footer-title">快速链接</h3>
          <ul class="footer-links">
            <li><router-link to="/" class="footer-link">首页</router-link></li>
            <li><router-link to="/articles" class="footer-link">所有文章</router-link></li>
            <li><router-link to="/about" class="footer-link">关于作者</router-link></li>
          </ul>
        </div>

        <!-- 文章分类 -->
        <div class="footer-section">
          <h3 class="footer-title">文章分类</h3>
          <ul class="footer-links">
            <li><router-link to="/articles?category=Vue.js" class="footer-link">Vue.js</router-link></li>
            <li><router-link to="/articles?category=JavaScript" class="footer-link">JavaScript</router-link></li>
            <li><router-link to="/articles?category=CSS" class="footer-link">CSS</router-link></li>
            <li><router-link to="/articles?category=TypeScript" class="footer-link">TypeScript</router-link></li>
          </ul>
        </div>

        <!-- 联系信息 -->
        <div class="footer-section">
          <h3 class="footer-title">联系我</h3>
          <ul class="contact-info">
            <li class="contact-item">
              <span class="contact-icon">📧</span>
              <span class="contact-text">zhangsan@example.com</span>
            </li>
            <li class="contact-item">
              <span class="contact-icon">📍</span>
              <span class="contact-text">中国 · 北京</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 版权信息 -->
      <div class="footer-bottom">
        <div class="copyright">
          © 2024 技术博客. 保留所有权利.
        </div>
        <div class="footer-extra">
          <router-link to="/privacy" class="footer-extra-link">隐私政策</router-link>
          <router-link to="/terms" class="footer-extra-link">使用条款</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// 页脚组件不需要额外的逻辑
</script>

<style>
.footer {
  background: #2c3e50;
  color: white;
  padding: 60px 0 30px;
  margin-top: auto;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 50px;
}

.footer-section {
  margin-bottom: 20px;
}

.footer-title {
  font-size: 1.3rem;
  margin-bottom: 25px;
  color: #ecf0f1;
  position: relative;
  padding-bottom: 10px;
}

.footer-title::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 40px;
  height: 2px;
  background: #3498db;
}

.footer-desc {
  color: #bdc3c7;
  line-height: 1.6;
  margin-bottom: 25px;
}

.social-icons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.social-icon {
  display: inline-block;
  padding: 8px 15px;
  background: rgba(255, 255, 255, 0.1);
  color: #ecf0f1;
  border-radius: 5px;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.social-icon:hover {
  background: #3498db;
  color: white;
  transform: translateY(-2px);
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-link {
  color: #bdc3c7;
  text-decoration: none;
  transition: color 0.3s;
  display: inline-block;
  padding: 5px 0;
}

.footer-link:hover {
  color: #3498db;
  transform: translateX(5px);
}

.contact-info {
  list-style: none;
  padding: 0;
  margin: 0;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  color: #bdc3c7;
}

.contact-icon {
  font-size: 1.2rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
}

.contact-text {
  flex: 1;
}

.footer-bottom {
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.copyright {
  color: #95a5a6;
  font-size: 0.95rem;
}

.footer-extra {
  display: flex;
  gap: 25px;
}

.footer-extra-link {
  color: #95a5a6;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.3s;
}

.footer-extra-link:hover {
  color: #3498db;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .footer {
    padding: 40px 0 20px;
  }
  
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
    gap: 15px;
  }
  
  .footer-extra {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
  
  .social-icons {
    justify-content: center;
  }
  
  .footer-section {
    text-align: center;
  }
  
  .footer-title::after {
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>