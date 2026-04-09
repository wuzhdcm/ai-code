// 博客文章数据
const blogPosts = [
    {
        id: 1,
        title: "深入理解CSS Grid布局",
        excerpt: "探索CSS Grid的强大功能，学习如何创建复杂的响应式布局。",
        date: "2023-10-15",
        category: "前端开发",
        image: "https://picsum.photos/400/300?random=2"
    },
    {
        id: 2,
        title: "JavaScript ES2023新特性解析",
        excerpt: "了解最新JavaScript版本带来的新特性和改进，提升开发效率。",
        date: "2023-10-10",
        category: "JavaScript",
        image: "https://picsum.photos/400/300?random=3"
    },
    {
        id: 3,
        title: "响应式设计最佳实践",
        excerpt: "掌握创建完美响应式网站的关键技巧和实用策略。",
        date: "2023-10-05",
        category: "设计",
        image: "https://picsum.photos/400/300?random=4"
    },
    {
        id: 4,
        title: "Web性能优化指南",
        excerpt: "从加载时间到渲染性能，全面提升网站用户体验。",
        date: "2023-09-28",
        category: "性能优化",
        image: "https://picsum.photos/400/300?random=5"
    }
];

// DOM元素
const articlesGrid = document.querySelector('.articles-grid');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTopBtn = document.querySelector('.back-to-top');
const navLinksItems = document.querySelectorAll('.nav-links a');

// 初始化函数
function init() {
    renderBlogPosts();
    setupEventListeners();
    updateActiveNavLink();
}

// 渲染博客文章
function renderBlogPosts() {
    articlesGrid.innerHTML = '';
    
    blogPosts.forEach(post => {
        const articleCard = document.createElement('article');
        articleCard.className = 'article-card';
        articleCard.innerHTML = `
            <div class="article-image">
                <img src="${post.image}" alt="${post.title}" loading="lazy">
            </div>
            <div class="article-content">
                <span class="article-category">${post.category}</span>
                <h3>${post.title}</h3>
                <p class="article-excerpt">${post.excerpt}</p>
                <div class="article-meta">
                    <time datetime="${post.date}">${formatDate(post.date)}</time>
                </div>
            </div>
        `;
        
        // 添加点击事件
        articleCard.addEventListener('click', () => {
            alert(`正在打开文章: ${post.title}\n\n作者: Starry\n发布日期: ${formatDate(post.date)}\n\n这是一个演示，实际项目中这里会跳转到文章详情页。`);
        });
        
        articlesGrid.appendChild(articleCard);
    });
}

// 格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// 设置事件监听器
function setupEventListeners() {
    // 移动端菜单切换
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // 点击导航链接时关闭移动端菜单
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            updateActiveNavLink();
        });
    });

    // 返回顶部按钮
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 点击页面其他地方关闭移动端菜单
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            navLinks.classList.remove('active');
        }
    });
}

// 更新活动导航链接
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinksItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 监听滚动事件更新导航链接
window.addEventListener('scroll', updateActiveNavLink);