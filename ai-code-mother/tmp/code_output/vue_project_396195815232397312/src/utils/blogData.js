export const blogPosts = [
  {
    id: 1,
    title: 'Vue3 组合式 API 入门指南',
    excerpt: '深入浅出地介绍 Vue3 组合式 API 的核心概念和使用方法，帮助你快速上手现代 Vue 开发。',
    content: 'Vue3 的组合式 API 是 Vue 生态中的一次重大革新。它提供了更灵活、更强大的代码组织方式，使得逻辑复用变得更加简单。通过 setup 函数和 ref、reactive 等响应式 API，我们可以更好地组织组件逻辑，提高代码的可读性和可维护性。',
    author: '张三',
    date: '2024-01-15',
    category: '前端开发',
    tags: ['Vue3', 'JavaScript', '前端'],
    readTime: '5分钟',
    image: 'https://picsum.photos/800/400?random=1'
  },
  {
    id: 2,
    title: '现代 CSS 布局技巧',
    excerpt: '掌握 Flexbox 和 Grid 布局，打造响应式网页设计。',
    content: '在现代网页设计中，CSS 布局技术已经发生了翻天覆地的变化。Flexbox 和 Grid 布局为我们提供了前所未有的布局能力。Flexbox 适合一维布局，而 Grid 则擅长二维布局。结合使用这两种技术，可以轻松实现复杂的响应式设计。',
    author: '李四',
    date: '2024-01-10',
    category: 'CSS',
    tags: ['CSS', '布局', '响应式'],
    readTime: '8分钟',
    image: 'https://picsum.photos/800/400?random=2'
  },
  {
    id: 3,
    title: 'JavaScript 性能优化实践',
    excerpt: '提升 JavaScript 应用性能的实用技巧和最佳实践。',
    content: 'JavaScript 性能优化是一个永恒的话题。从代码层面的优化到运行时的性能调优，每一个细节都可能影响用户体验。本文将从内存管理、事件委托、防抖节流、异步加载等多个角度，分享 JavaScript 性能优化的实践经验。',
    author: '王五',
    date: '2024-01-05',
    category: 'JavaScript',
    tags: ['JavaScript', '性能', '优化'],
    readTime: '10分钟',
    image: 'https://picsum.photos/800/400?random=3'
  },
  {
    id: 4,
    title: '响应式设计的最佳实践',
    excerpt: '构建适配各种设备的现代化网页设计。',
    content: '在移动设备普及的今天，响应式设计已经成为网页开发的标配。本文将从媒体查询、相对单位、图片优化、断点设计等方面，详细介绍响应式设计的最佳实践，帮助你构建完美的跨设备用户体验。',
    author: '赵六',
    date: '2023-12-28',
    category: '设计',
    tags: ['响应式', '设计', '移动端'],
    readTime: '7分钟',
    image: 'https://picsum.photos/800/400?random=4'
  },
  {
    id: 5,
    title: '前端工程化入门',
    excerpt: '从零开始构建现代化的前端开发工作流。',
    content: '前端工程化是现代前端开发的重要环节。它包括构建工具、模块化、自动化测试、代码规范等多个方面。本文将介绍如何使用 Vite、Webpack 等工具搭建前端工程化环境，提高开发效率和代码质量。',
    author: '钱七',
    date: '2023-12-20',
    category: '工程化',
    tags: ['工程化', 'Vite', 'Webpack'],
    readTime: '12分钟',
    image: 'https://picsum.photos/800/400?random=5'
  }
]

export const getPostById = (id) => {
  return blogPosts.find(post => post.id === parseInt(id))
}

export const getRecentPosts = (limit = 3) => {
  return [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, limit)
}