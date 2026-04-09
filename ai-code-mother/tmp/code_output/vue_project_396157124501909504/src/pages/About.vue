<template>
  <div class="about-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">关于作者</h1>
        <p class="page-subtitle">
          一个热爱技术、喜欢分享的前端开发者
        </p>
      </div>

      <!-- 作者信息 -->
      <div class="author-profile">
        <div class="profile-header">
          <div class="avatar-container">
            <img 
              src="https://picsum.photos/200/200?random=100" 
              alt="作者头像" 
              class="author-avatar"
            >
          </div>
          <div class="profile-info">
            <h2 class="author-name">张三</h2>
            <p class="author-title">前端开发工程师</p>
            <div class="social-links">
              <a href="#" class="social-link">GitHub</a>
              <a href="#" class="social-link">Twitter</a>
              <a href="#" class="social-link">掘金</a>
              <a href="#" class="social-link">邮箱</a>
            </div>
          </div>
        </div>

        <div class="profile-content">
          <!-- 个人简介 -->
          <section class="profile-section">
            <h3 class="section-title">个人简介</h3>
            <div class="section-content">
              <p>我是一名专注于前端开发的技术爱好者，拥有 5 年以上的 Web 开发经验。热衷于探索新技术，特别是 Vue.js 生态系统和现代前端工具链。</p>
              <p>在工作中，我主要负责构建高性能、可维护的前端应用，同时也参与技术选型和团队技术培训。业余时间喜欢写技术博客，分享学习心得和实践经验。</p>
              <p>我相信技术应该服务于业务，好的技术方案应该既优雅又实用。持续学习、乐于分享是我一直坚持的理念。</p>
            </div>
          </section>

          <!-- 技术栈 -->
          <section class="profile-section">
            <h3 class="section-title">技术栈</h3>
            <div class="skills-grid">
              <div class="skill-category">
                <h4 class="category-title">前端框架</h4>
                <div class="skill-tags">
                  <span class="skill-tag">Vue 3</span>
                  <span class="skill-tag">React</span>
                  <span class="skill-tag">Nuxt.js</span>
                  <span class="skill-tag">Next.js</span>
                </div>
              </div>
              <div class="skill-category">
                <h4 class="category-title">构建工具</h4>
                <div class="skill-tags">
                  <span class="skill-tag">Vite</span>
                  <span class="skill-tag">Webpack</span>
                  <span class="skill-tag">Rollup</span>
                </div>
              </div>
              <div class="skill-category">
                <h4 class="category-title">CSS 框架</h4>
                <div class="skill-tags">
                  <span class="skill-tag">Tailwind CSS</span>
                  <span class="skill-tag">SCSS/Sass</span>
                  <span class="skill-tag">CSS Modules</span>
                </div>
              </div>
              <div class="skill-category">
                <h4 class="category-title">其他技术</h4>
                <div class="skill-tags">
                  <span class="skill-tag">TypeScript</span>
                  <span class="skill-tag">Node.js</span>
                  <span class="skill-tag">GraphQL</span>
                  <span class="skill-tag">Docker</span>
                </div>
              </div>
            </div>
          </section>

          <!-- 工作经历 -->
          <section class="profile-section">
            <h3 class="section-title">工作经历</h3>
            <div class="timeline">
              <div class="timeline-item">
                <div class="timeline-date">2021 - 至今</div>
                <div class="timeline-content">
                  <h4 class="timeline-title">高级前端工程师 - ABC 科技公司</h4>
                  <p class="timeline-desc">
                    负责公司核心产品的前端架构设计和开发，带领 5 人前端团队，推动技术栈升级和工程化建设。
                    主导了从 Vue 2 到 Vue 3 的迁移项目，提升了开发效率和代码质量。
                  </p>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">2019 - 2021</div>
                <div class="timeline-content">
                  <h4 class="timeline-title">前端开发工程师 - XYZ 互联网公司</h4>
                  <p class="timeline-desc">
                    参与多个 B 端和 C 端项目的开发，积累了丰富的业务开发经验。
                    负责前端性能优化，将页面加载速度提升了 40%。
                    建立了团队的前端代码规范和技术文档体系。
                  </p>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">2018 - 2019</div>
                <div class="timeline-content">
                  <h4 class="timeline-title">前端开发实习生 - 创业公司</h4>
                  <p class="timeline-desc">
                    参与公司官网和后台管理系统的开发，学习了现代前端开发流程。
                    在导师指导下掌握了 Vue.js 和 React 的基本使用。
                    完成了多个功能模块的开发，获得了团队的好评。
                  </p>
                </div>
              </div>
            </div>
          </section>

          <!-- 项目经验 -->
          <section class="profile-section">
            <h3 class="section-title">项目经验</h3>
            <div class="projects-grid">
              <div class="project-card">
                <div class="project-header">
                  <h4 class="project-title">企业级后台管理系统</h4>
                  <span class="project-year">2023</span>
                </div>
                <p class="project-desc">
                  基于 Vue 3 + TypeScript + Vite 构建的大型后台管理系统，包含用户管理、权限控制、数据可视化等模块。
                </p>
                <div class="project-tech">
                  <span class="tech-tag">Vue 3</span>
                  <span class="tech-tag">TypeScript</span>
                  <span class="tech-tag">Vite</span>
                  <span class="tech-tag">Element Plus</span>
                </div>
              </div>
              <div class="project-card">
                <div class="project-header">
                  <h4 class="project-title">电商平台前端重构</h4>
                  <span class="project-year">2022</span>
                </div>
                <p class="project-desc">
                  将传统 jQuery 项目重构为 Vue 3 单页应用，实现了组件化开发和状态管理，提升了用户体验和开发效率。
                </p>
                <div class="project-tech">
                  <span class="tech-tag">Vue 3</span>
                  <span class="tech-tag">Vue Router</span>
                  <span class="tech-tag">Pinia</span>
                  <span class="tech-tag">Axios</span>
                </div>
              </div>
              <div class="project-card">
                <div class="project-header">
                  <h4 class="project-title">移动端 H5 应用</h4>
                  <span class="project-year">2021</span>
                </div>
                <p class="project-desc">
                  开发面向移动端的营销活动页面，采用响应式设计和性能优化技术，支持千万级 PV 访问。
                </p>
                <div class="project-tech">
                  <span class="tech-tag">Vue 2</span>
                  <span class="tech-tag">Vant</span>
                  <span class="tech-tag">Webpack</span>
                  <span class="tech-tag">PWA</span>
                </div>
              </div>
            </div>
          </section>

          <!-- 联系我 -->
          <section class="profile-section">
            <h3 class="section-title">联系我</h3>
            <div class="contact-info">
              <div class="contact-item">
                <span class="contact-icon">📧</span>
                <div class="contact-details">
                  <div class="contact-label">邮箱</div>
                  <div class="contact-value">zhangsan@example.com</div>
                </div>
              </div>
              <div class="contact-item">
                <span class="contact-icon">💼</span>
                <div class="contact-details">
                  <div class="contact-label">GitHub</div>
                  <div class="contact-value">github.com/zhangsan</div>
                </div>
              </div>
              <div class="contact-item">
                <span class="contact-icon">📍</span>
                <div class="contact-details">
                  <div class="contact-label">所在地</div>
                  <div class="contact-value">中国 · 北京</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 关于页面不需要额外的逻辑
</script>

<style>
.about-page {
  padding: 40px 0 80px;
}

.page-header {
  text-align: center;
  margin-bottom: 60px;
}

.page-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 15px;
}

.page-subtitle {
  color: #666;
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto;
}

.author-profile {
  max-width: 1000px;
  margin: 0 auto;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 40px;
  margin-bottom: 60px;
  padding: 40px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.avatar-container {
  flex-shrink: 0;
}

.author-avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid #f8f9fa;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.profile-info {
  flex: 1;
}

.author-name {
  font-size: 2.2rem;
  color: #2c3e50;
  margin-bottom: 10px;
}

.author-title {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 25px;
}

.social-links {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.social-link {
  padding: 8px 20px;
  background: #f8f9fa;
  color: #3498db;
  border-radius: 20px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
}

.social-link:hover {
  background: #3498db;
  color: white;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.profile-section {
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.section-title {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
}

.section-content {
  line-height: 1.8;
  color: #444;
}

.section-content p {
  margin-bottom: 20px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.skill-category {
  padding: 25px;
  background: #f8f9fa;
  border-radius: 10px;
}

.category-title {
  font-size: 1.3rem;
  color: #2c3e50;
  margin-bottom: 20px;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-tag {
  padding: 6px 15px;
  background: white;
  color: #3498db;
  border-radius: 20px;
  font-size: 0.9rem;
  border: 1px solid #e0e0e0;
}

.timeline {
  position: relative;
  padding-left: 30px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #3498db;
}

.timeline-item {
  position: relative;
  margin-bottom: 40px;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: -36px;
  top: 5px;
  width: 12px;
  height: 12px;
  background: white;
  border: 3px solid #3498db;
  border-radius: 50%;
}

.timeline-date {
  font-weight: bold;
  color: #3498db;
  margin-bottom: 10px;
  font-size: 1.1rem;
}

.timeline-title {
  font-size: 1.3rem;
  color: #2c3e50;
  margin-bottom: 10px;
}

.timeline-desc {
  color: #666;
  line-height: 1.6;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.project-card {
  padding: 25px;
  background: #f8f9fa;
  border-radius: 10px;
  transition: transform 0.3s;
}

.project-card:hover {
  transform: translateY(-5px);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
}

.project-title {
  font-size: 1.3rem;
  color: #2c3e50;
  margin-right: 15px;
}

.project-year {
  background: #3498db;
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 0.85rem;
}

.project-desc {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-tag {
  padding: 4px 12px;
  background: white;
  color: #666;
  border-radius: 15px;
  font-size: 0.85rem;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 20px;
}

.contact-icon {
  font-size: 1.5rem;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: 50%;
}

.contact-details {
  flex: 1;
}

.contact-label {
  font-size: 0.9rem;
  color: #999;
  margin-bottom: 5px;
}

.contact-value {
  font-size: 1.1rem;
  color: #333;
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
    gap: 25px;
    padding: 30px;
  }
  
  .author-avatar {
    width: 120px;
    height: 120px;
  }
  
  .author-name {
    font-size: 1.8rem;
  }
  
  .social-links {
    justify-content: center;
  }
  
  .profile-section {
    padding: 30px;
  }
  
  .skills-grid {
    grid-template-columns: 1fr;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .timeline {
    padding-left: 20px;
  }
  
  .timeline-item::before {
    left: -26px;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 2rem;
  }
  
  .profile-header {
    padding: 25px 20px;
  }
  
  .profile-section {
    padding: 25px 20px;
  }
  
  .section-title {
    font-size: 1.5rem;
  }
  
  .contact-item {
    flex-direction: column;
    text-align: center;
    gap: 15px;
  }
}
</style>