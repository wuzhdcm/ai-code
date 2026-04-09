// 博客交互功能
document.addEventListener('DOMContentLoaded', function() {
    console.log('代码与思考 | 技术博客已加载完成！');
    
    // 导航点击效果
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionName = this.textContent;
            console.log(`导航到: ${sectionName}`);
            
            // 平滑滚动到对应部分（简化版）
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
    
    // 文章点击效果
    const articles = document.querySelectorAll('article');
    articles.forEach((article, index) => {
        article.addEventListener('click', function() {
            const title = this.querySelector('h2').textContent;
            console.log(`点击了文章: ${title}`);
            
            // 添加视觉反馈
            this.style.backgroundColor = '#f8f9fa';
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 300);
        });
    });
    
    // 图片悬停效果
    const images = document.querySelectorAll('article img');
    images.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.opacity = '0.9';
            this.style.transform = 'scale(1.02)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });
    });
    
    // 页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});