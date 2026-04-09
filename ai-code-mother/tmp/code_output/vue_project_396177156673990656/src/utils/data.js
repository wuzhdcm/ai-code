export const articles = [
  {
    id: 1,
    title: 'Vue3 组合式 API 实战指南',
    excerpt: '深入探讨 Vue3 组合式 API 的核心概念和最佳实践，帮助开发者更好地组织和管理组件逻辑。',
    content: 'Vue3 的组合式 API 为我们提供了更灵活、更强大的组件组织方式。通过组合式函数，我们可以将相关的逻辑组织在一起，提高代码的可读性和可维护性。本文将详细介绍组合式 API 的核心概念，包括响应式数据、计算属性、侦听器等，并通过实际案例展示如何在实际项目中应用这些概念。',
    date: '2024-01-15',
    category: '前端开发',
    image: 'https://picsum.photos/800/400?random=1',
    author: '张三',
    readTime: '5分钟'
  },
  {
    id: 2,
    title: '现代 CSS 布局技巧',
    excerpt: '掌握 Flexbox 和 Grid 布局，创建响应式、美观的网页设计。',
    content: '现代 CSS 布局技术如 Flexbox 和 Grid 已经彻底改变了我们构建网页布局的方式。Flexbox 擅长一维布局，而 Grid 则提供了强大的二维布局能力。本文将深入探讨这两种布局技术的核心概念、使用场景和最佳实践，帮助你创建更加灵活、响应式的网页设计。',
    date: '2024-01-10',
    category: 'CSS',
    image: 'https://picsum.photos/800/400?random=2',
    author: '李四',
    readTime: '8分钟'
  },
  {
    id: 3,
    title: 'JavaScript 性能优化策略',
    excerpt: '提升 JavaScript 应用性能的关键技巧和实践方法。',
    content: '在当今的 Web 应用中，JavaScript 性能直接影响用户体验。本文将介绍一系列 JavaScript 性能优化策略，包括代码分割、懒加载、内存管理、事件委托等。通过这些优化技巧，你可以显著提升应用的加载速度和运行效率，为用户提供更流畅的体验。',
    date: '2024-01-05',
    category: 'JavaScript',
    image: 'https://picsum.photos/800/400?random=3',
    author: '王五',
    readTime: '6分钟'
  },
  {
    id: 4,
    title: '响应式设计最佳实践',
    excerpt: '创建适配各种设备的响应式网站，提升用户体验。',
    content: '响应式设计已经成为现代 Web 开发的标配。本文将介绍响应式设计的基本原则、常用技术和最佳实践。从移动优先的设计理念到媒体查询的使用，再到响应式图片和布局的实现，我们将全面探讨如何创建真正适配各种设备的优秀网站。',
    date: '2023-12-28',
    category: '设计',
    image: 'https://picsum.photos/800/400?random=4',
    author: '赵六',
    readTime: '7分钟'
  },
  {
    id: 5,
    title: 'Vite 构建工具深度解析',
    excerpt: '了解 Vite 的工作原理和优势，提升开发效率。',
    content: 'Vite 作为新一代的前端构建工具，以其极快的启动速度和热更新能力赢得了开发者的青睐。本文将深入解析 Vite 的工作原理，包括其基于 ES 模块的开发服务器、原生 ESM 的支持、以及高效的构建流程。我们还将探讨如何在项目中充分利用 Vite 的优势，提升开发体验。',
    date: '2023-12-20',
    category: '工具',
    image: 'https://picsum.photos/800/400?random=5',
    author: '孙七',
    readTime: '10分钟'
  },
  {
    id: 6,
    title: 'Web 可访问性指南',
    excerpt: '创建对所有人都友好的网站，提升网站的可访问性。',
    content: 'Web 可访问性不仅是一项法律要求，更是良好用户体验的重要组成部分。本文将介绍 Web 可访问性的基本原则、WCAG 指南以及实现可访问性的具体技术。从语义化 HTML 到 ARIA 属性的使用，再到键盘导航和屏幕阅读器的支持，我们将全面探讨如何创建对所有人都友好的网站。',
    date: '2023-12-15',
    category: '最佳实践',
    image: 'https://picsum.photos/800/400?random=6',
    author: '周八',
    readTime: '9分钟'
  }
]

export const featuredArticles = articles.slice(0, 3)