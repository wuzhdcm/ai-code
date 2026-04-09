// 博客交互功能
document.addEventListener('DOMContentLoaded', function() {
    // 为所有文章添加点击效果
    const articles = document.querySelectorAll('article');
    articles.forEach(article => {
        article.addEventListener('click', function() {
            this.style.backgroundColor = '#f9f9f9';
        });
    });
    
    // 导航链接点击处理
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            alert('导航到: ' + this.textContent);
        });
    });
});