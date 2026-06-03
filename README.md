# AI Code Mother

AI Code Mother 是一个前后端分离的 AI 代码生成平台。用户可以通过自然语言描述创建网站应用，系统会根据需求自动选择代码生成模式，流式生成代码，并支持在线预览、部署、下载源码和应用管理。

## 项目功能

- 用户注册、登录、退出和登录态管理
- 通过提示词创建应用
- AI 流式对话生成代码
- 支持单文件 HTML、多文件 HTML/CSS/JS、Vue 工程三种生成模式
- 在线预览生成结果
- 应用部署和部署地址访问
- 下载生成项目源码压缩包
- 生成应用封面截图并上传 COS
- 我的应用、精选应用分页查询
- 管理员应用管理、用户管理和对话历史管理
- Redis 会话存储、接口限流、本地缓存
- Knife4j OpenAPI 接口文档

## 技术栈

### 后端

- Java 21
- Spring Boot 3.5
- Spring Web
- MyBatis-Flex
- MySQL
- Redis / Spring Session / Redisson
- LangChain4j / LangGraph4j
- Reactor
- Caffeine
- Selenium / WebDriverManager
- 腾讯云 COS
- Knife4j OpenAPI
- Maven

### 前端

- Vue 3
- TypeScript
- Vite
- Ant Design Vue
- Vue Router
- Pinia
- Axios
- Markdown-it
- Highlight.js
- ESLint / Prettier

## 目录结构

```text
.
├── ai-code-mother/                 # 后端项目
│   ├── sql/create_table.sql         # 数据库初始化脚本
│   ├── src/main/java/com/wzh/aicodemother/
│   │   ├── ai/                      # AI 服务、模型工厂和工具调用
│   │   ├── config/                  # 配置类
│   │   ├── controller/              # 接口控制器
│   │   ├── core/                    # 代码解析、保存、构建和流处理核心逻辑
│   │   ├── mapper/                  # MyBatis-Flex Mapper
│   │   ├── model/                   # 实体、DTO、VO、枚举
│   │   ├── service/                 # 业务服务
│   │   └── utils/                   # 工具类
│   └── src/main/resources/
│       ├── application.yml          # 主配置
│       ├── application-local.yml    # 本地私有配置
│       ├── mapper/                  # XML Mapper
│       └── prompt/                  # AI 提示词模板
├── ai-code-mother-frontend/         # 前端项目
│   ├── src/api/                     # 后端接口封装
│   ├── src/components/              # 公共组件
│   ├── src/config/                  # 前端环境配置
│   ├── src/layouts/                 # 页面布局
│   ├── src/pages/                   # 页面
│   ├── src/router/                  # 路由
│   ├── src/stores/                  # Pinia 状态
│   └── src/utils/                   # 工具函数
└── application-local.yml            # 根目录本地配置备份
```

## 环境要求

- JDK 21
- Maven 3.9+
- Node.js 22+
- npm
- MySQL 8+
- Redis 6+
- Chrome 或 Chromium，用于 Selenium 截图

## 后端启动

1. 创建数据库并导入表结构：

```sql
source ai-code-mother/sql/create_table.sql;
```

也可以直接在 MySQL 客户端中执行 `ai-code-mother/sql/create_table.sql`。

2. 修改后端配置。

主配置文件位于 `ai-code-mother/src/main/resources/application.yml`，默认端口为 `8123`，接口前缀为 `/api`。

本地私有配置位于 `ai-code-mother/src/main/resources/application-local.yml`。建议仅在本地维护该文件，并避免提交真实密钥：

```yaml
langchain4j:
  open-ai:
    chat-model:
      base-url: https://api.deepseek.com
      api-key: your-api-key
      model-name: deepseek-chat
    streaming-chat-model:
      base-url: https://api.deepseek.com
      api-key: your-api-key
      model-name: deepseek-chat
    reasoning-streaming-chat-model:
      base-url: https://api.deepseek.com
      api-key: your-api-key
      model-name: deepseek-reasoner
    routing-chat-model:
      base-url: https://api.deepseek.com
      api-key: your-api-key
      model-name: deepseek-chat

cos:
  client:
    host: https://your-cos-domain
    secretId: your-secret-id
    secretKey: your-secret-key
    region: your-region
    bucket: your-bucket
```

3. 确认 MySQL 和 Redis 已启动。

默认数据库配置：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/ai_code_mother
    username: root
    password: 123456
  data:
    redis:
      host: localhost
      port: 6379
      database: 0
```

4. 启动后端：

```bash
cd ai-code-mother
./mvnw spring-boot:run
```

Windows PowerShell：

```powershell
cd ai-code-mother
.\mvnw.cmd spring-boot:run
```

后端启动后访问：

- 健康检查：`http://localhost:8123/api/health/`
- 接口文档：`http://localhost:8123/api/doc.html`

## 前端启动

1. 安装依赖：

```bash
cd ai-code-mother-frontend
npm install
```

2. 创建前端环境变量文件，例如 `.env.local`：

```env
VITE_API_BASE_URL=http://localhost:8123/api
VITE_DEPLOY_DOMAIN=http://localhost:800
VITE_APP_DEPLOY_BASE_URL=http://localhost:800
```

3. 启动开发服务器：

```bash
npm run dev
```

Vite 默认会启动在 `http://localhost:5173`。前端已配置 `/api` 代理到 `http://localhost:8123`。

## 常用命令

### 后端

```bash
cd ai-code-mother
./mvnw test
./mvnw package
./mvnw spring-boot:run
```

### 前端

```bash
cd ai-code-mother-frontend
npm run dev
npm run build
npm run type-check
npm run lint
npm run format
npm run openapi2ts
```

## 主要接口

后端统一接口前缀为 `/api`。

| 模块 | 路径 | 说明 |
| --- | --- | --- |
| 健康检查 | `GET /api/health/` | 服务存活检测 |
| 用户 | `/api/user/**` | 注册、登录、退出、用户管理 |
| 应用 | `/api/app/**` | 应用创建、编辑、查询、部署、下载 |
| AI 生成 | `GET /api/app/chat/gen/code` | SSE 流式生成代码 |
| 对话历史 | `/api/chatHistory/**` | 查询应用对话记录和管理后台分页 |
| 静态资源 | `GET /api/static/{deployKey}/**` | 访问部署后的静态资源 |

更多接口参数请访问 Knife4j 文档：`http://localhost:8123/api/doc.html`。

## 代码生成模式

| 类型 | 值 | 说明 |
| --- | --- | --- |
| 原生 HTML 模式 | `html` | 生成单个 `index.html` |
| 原生多文件模式 | `multi_file` | 生成 `index.html`、`style.css`、`script.js` |
| Vue 工程模式 | `vue_project` | 生成 Vue 工程并构建 `dist` |

生成代码默认会写入后端项目的 `tmp/code_output` 目录，部署后的代码会写入 `tmp/code_deploy` 目录。

## 开发流程

1. 用户在首页输入应用需求。
2. 后端创建应用记录，并通过 AI 路由服务判断生成模式。
3. 前端进入应用对话页，调用 SSE 接口发起生成。
4. 后端流式返回 AI 生成内容，并保存聊天记录。
5. 生成结束后，后端解析并保存代码文件。
6. 前端通过静态资源接口预览生成结果。
7. 用户可部署应用、下载源码或继续对话修改。

## 注意事项

- `application-local.yml`、`.env.local` 等本地配置可能包含密钥，提交前请确认已经脱敏或加入 `.gitignore`。
- 项目依赖 MySQL 和 Redis，后端启动前需要确保服务可连接。
- 截图功能依赖 Chrome/Chromium 和 Selenium，服务器环境需要具备浏览器运行条件。
- COS 上传需要正确配置腾讯云 COS 的 `host`、`secretId`、`secretKey`、`region` 和 `bucket`。
- Vue 工程模式会调用前端构建流程，运行环境需要可用的 Node.js 和 npm。

## License

当前仓库未声明许可证。如需开源发布，请补充明确的 License 文件。
