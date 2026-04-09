<template>
  <div class="about">
    <div class="container">
      <div class="about-header">
        <h1>关于我</h1>
        <p class="subtitle">技术爱好者，终身学习者</p>
      </div>
      
      <div class="about-content">
        <div class="about-intro">
          <div class="intro-text">
            <h2>个人简介</h2>
            <p>你好！我是一名前端开发工程师，热爱探索新技术，享受用代码创造价值的乐趣。在这个快速变化的时代，我坚信持续学习是保持竞争力的关键。</p>
            <p>我的技术栈主要集中在现代前端开发领域，包括 Vue.js、React、TypeScript 等。除了技术，我也关注用户体验设计和产品思维。</p>
          </div>
          <div class="intro-image">
            <img src="https://picsum.photos/400/400?random=12" alt="个人照片">
          </div>
        </div>
        
        <div class="skills-section">
          <h2>技术专长</h2>
          <div class="skills-grid">
            <div class="skill-card">
              <i class="fab fa-vuejs skill-icon"></i>
              <h3>Vue.js 开发</h3>
              <p>精通 Vue2/Vue3，熟悉组合式 API、Vue Router、Pinia 等生态工具</p>
            </div>
            <div class="skill-card">
              <i class="fab fa-react skill-icon"></i>
              <h3>React 开发</h3>
              <p>熟悉 React Hooks、Redux、Next.js 等现代 React 技术栈</p>
            </div>
            <div class="skill-card">
              <i class="fab fa-js skill-icon"></i>
              <h3>JavaScript/TypeScript</h3>
              <p>深入理解 JavaScript 核心概念，熟练使用 TypeScript 进行类型安全开发</p>
            </div>
            <div class="skill-card">
              <i class="fas fa-paint-brush skill-icon"></i>
              <h3>UI/UX 设计</h3>
              <p>关注用户体验，能够独立完成界面设计和交互原型制作</p>
            </div>
          </div>
        </div>
        
        <div class="contact-section">
          <h2>联系我</h2>
          <p>如果你对我的文章感兴趣，或者有任何技术问题想要交流，欢迎通过以下方式联系我：</p>
          <div class="contact-methods">
            <div class="contact-method">
              <i class="fas fa-envelope"></i>
              <span>contact@example.com</span>
            </div>
            <div class="contact-method">
              <i class="fab fa-github"></i>
              <span>github.com/username</span>
            </div>
            <div class="contact-method">
              <i class="fab fa-weibo"></i>
              <span>@个人博客</span>
            </div>
          </div>
        </div>
        
        <div class="blog-purpose">
          <h2>博客宗旨</h2>
          <p>创建这个博客的初衷是记录自己的学习历程和技术思考。我相信分享是最好的学习方式，通过写作可以加深对知识的理解，也能帮助到有同样困惑的朋友。</p>
          <p>在这里，你不仅能看到技术文章，也会发现一些生活感悟和读书笔记。技术改变世界，而人文关怀让技术更有温度。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-header {
  text-align: center;
  margin-bottom: 3rem;
}

.about-header h1 {
  font-size: 3rem;
  color: #333;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1.2rem;
  color: #666;
}

.about-intro {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  margin-bottom: 4rem;
}

.intro-text h2 {
  margin-bottom: 1.5rem;
  color: #333;
}

.intro-text p {
  margin-bottom: 1.5rem;
  line-height: 1.8;
  color: #555;
}

.intro-image img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.skills-section {
  margin-bottom: 4rem;
}

.skills-section h2 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.skill-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.skill-card:hover {
  transform: translateY(-5px);
}

.skill-icon {
  font-size: 3rem;
  color: #667eea;
  margin-bottom: 1rem;
}

.skill-card h3 {
  margin-bottom: 1rem;
  color: #333;
}

.skill-card p {
  color: #666;
  line-height: 1.6;
}

.contact-section {
  background: #f8f9fa;
  padding: 3rem;
  border-radius: 10px;
  margin-bottom: 4rem;
  text-align: center;
}

.contact-section h2 {
  margin-bottom: 1rem;
  color: #333;
}

.contact-section p {
  margin-bottom: 2rem;
  color: #666;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.contact-methods {
  display: flex;
  justify-content: center;
  gap: 3rem;
  flex-wrap: wrap;
}

.contact-method {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #667eea;
  font-size: 1.1rem;
}

.contact-method i {
  font-size: 1.5rem;
}

.blog-purpose {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.blog-purpose h2 {
  margin-bottom: 1.5rem;
  color: #333;
}

.blog-purpose p {
  margin-bottom: 1.5rem;
  line-height: 1.8;
  color: #555;
}

@media (max-width: 768px) {
  .about-header h1 {
    font-size: 2.5rem;
  }
  
  .about-intro {
    grid-template-columns: 1fr;
  }
  
  .intro-image {
    order: -1;
  }
  
  .contact-methods {
    flex-direction: column;
    gap: 1.5rem;
  }
}
</style>