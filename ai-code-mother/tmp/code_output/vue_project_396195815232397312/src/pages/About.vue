<template>
  <div class="about">
    <div class="about-header">
      <h1>关于我</h1>
      <p>技术爱好者，终身学习者</p>
    </div>

    <div class="about-content">
      <div class="about-profile">
        <div class="profile-image">
          <img src="https://picsum.photos/300/300?random=7" alt="个人头像">
        </div>
        <div class="profile-info">
          <h2>张三</h2>
          <p class="profile-title">前端开发工程师</p>
          <div class="profile-social">
            <a href="#" class="social-link"><i class="fab fa-github"></i></a>
            <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
            <a href="#" class="social-link"><i class="fab fa-linkedin"></i></a>
            <a href="#" class="social-link"><i class="fas fa-envelope"></i></a>
          </div>
        </div>
      </div>

      <div class="about-sections">
        <section class="about-section">
          <h3><i class="fas fa-code"></i> 技术栈</h3>
          <div class="skills">
            <span class="skill">Vue.js</span>
            <span class="skill">React</span>
            <span class="skill">TypeScript</span>
            <span class="skill">Node.js</span>
            <span class="skill">CSS3</span>
            <span class="skill">JavaScript</span>
            <span class="skill">Vite</span>
            <span class="skill">Git</span>
          </div>
        </section>

        <section class="about-section">
          <h3><i class="fas fa-graduation-cap"></i> 教育背景</h3>
          <div class="education-item">
            <h4>计算机科学与技术 学士</h4>
            <p class="education-school">某某大学</p>
            <p class="education-period">2018 - 2022</p>
          </div>
        </section>

        <section class="about-section">
          <h3><i class="fas fa-briefcase"></i> 工作经历</h3>
          <div class="experience-item">
            <h4>高级前端开发工程师</h4>
            <p class="experience-company">某某科技公司</p>
            <p class="experience-period">2022 - 至今</p>
            <p class="experience-desc">负责公司核心产品的前端架构设计和开发工作，带领团队完成多个大型项目。</p>
          </div>
        </section>

        <section class="about-section">
          <h3><i class="fas fa-heart"></i> 兴趣爱好</h3>
          <div class="hobbies">
            <div class="hobby">
              <i class="fas fa-book"></i>
              <span>阅读</span>
            </div>
            <div class="hobby">
              <i class="fas fa-music"></i>
              <span>音乐</span>
            </div>
            <div class="hobby">
              <i class="fas fa-gamepad"></i>
              <span>游戏</span>
            </div>
            <div class="hobby">
              <i class="fas fa-hiking"></i>
              <span>徒步</span>
            </div>
          </div>
        </section>
      </div>

      <div class="about-contact">
        <h3>联系我</h3>
        <p>如果你有任何问题或合作意向，欢迎通过以下方式联系我：</p>
        <div class="contact-info">
          <p><i class="fas fa-envelope"></i> email@example.com</p>
          <p><i class="fas fa-phone"></i> +86 138-8888-8888</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 关于页面组件
</script>

<style>
.about {
  padding: 20px 0;
}

.about-header {
  text-align: center;
  margin-bottom: 50px;
}

.about-header h1 {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 10px;
}

.about-header p {
  color: #666;
  font-size: 1.1rem;
}

.about-content {
  max-width: 800px;
  margin: 0 auto;
}

.about-profile {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 40px;
  align-items: center;
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  margin-bottom: 40px;
}

.profile-image img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid #667eea;
}

.profile-info h2 {
  font-size: 2rem;
  color: #333;
  margin-bottom: 10px;
}

.profile-title {
  color: #667eea;
  font-size: 1.1rem;
  margin-bottom: 20px;
  font-weight: bold;
}

.profile-social {
  display: flex;
  gap: 15px;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: #f0f2ff;
  color: #667eea;
  border-radius: 50%;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: #667eea;
  color: white;
  transform: translateY(-3px);
}

.about-sections {
  display: grid;
  gap: 30px;
  margin-bottom: 40px;
}

.about-section {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.about-section h3 {
  color: #333;
  margin-bottom: 20px;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 10px;
}

.about-section h3 i {
  color: #667eea;
}

.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill {
  background: #f0f2ff;
  color: #667eea;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.education-item, .experience-item {
  margin-bottom: 20px;
}

.education-item:last-child, .experience-item:last-child {
  margin-bottom: 0;
}

.education-item h4, .experience-item h4 {
  color: #333;
  margin-bottom: 5px;
  font-size: 1.1rem;
}

.education-school, .experience-company {
  color: #667eea;
  font-weight: 500;
  margin-bottom: 5px;
}

.education-period, .experience-period {
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.experience-desc {
  color: #666;
  line-height: 1.6;
}

.hobbies {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 20px;
}

.hobby {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px;
  background: #f8f9ff;
  border-radius: 10px;
  transition: transform 0.3s ease;
}

.hobby:hover {
  transform: translateY(-5px);
}

.hobby i {
  font-size: 2rem;
  color: #667eea;
}

.hobby span {
  color: #333;
  font-weight: 500;
}

.about-contact {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px;
  border-radius: 10px;
  text-align: center;
}

.about-contact h3 {
  font-size: 1.8rem;
  margin-bottom: 20px;
}

.about-contact p {
  margin-bottom: 20px;
  opacity: 0.9;
}

.contact-info {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.contact-info p {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
}

.contact-info i {
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .about-profile {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 20px;
  }
  
  .profile-image {
    display: flex;
    justify-content: center;
  }
  
  .profile-social {
    justify-content: center;
  }
  
  .skills {
    justify-content: center;
  }
  
  .contact-info {
    flex-direction: column;
    gap: 15px;
  }
}
</style>