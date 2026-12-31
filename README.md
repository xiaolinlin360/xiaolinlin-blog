# xiaolinlin-blog

个人博客的访客前台，负责展示文章、图库、随笔和留言内容。

## 功能

- 首页展示站点信息、最新内容和统计信息
- 博客文章列表、文章详情、Markdown 内容展示和代码高亮
- 摄影图库列表和图片详情
- 随笔列表和随笔详情
- 留言板和留言回复展示
- Giscus 评论能力
- 响应式布局、明暗主题和移动端适配
- Aegis 前端监控接入

## 技术栈

- Vue 3
- TypeScript
- Vite
- Vue Router
- Pinia 和 pinia-plugin-persistedstate
- Axios
- Element Plus
- ECharts
- Markdown-it 和 highlight.js
- markstream-vue
- Outfit、JetBrains Mono 和霞鹜文楷字体

## 开发

需要 Node.js 20+、pnpm 和已经运行的博客后端服务。

```bash
pnpm install
pnpm dev
```

接口地址通过环境变量 `VITE_API_BASE` 配置。可以复制 `.env.template` 为 `.env`，再填写实际值。

```env
VITE_API_BASE=http://localhost:3001
VITE_AEGIS_ID=your-aegis-id
VITE_AEGIS_URL=https://your-aegis-endpoint.example.com
```

## 构建

```bash
pnpm build
pnpm preview
```

构建命令会先执行 Vue TypeScript 检查，再生成生产构建文件。

## 页面

| 页面 | 路径 | 作用 |
| --- | --- | --- |
| 首页 | `/` | 展示博客首页内容 |
| 文章 | `/blog` | 浏览文章列表 |
| 文章详情 | `/article/:uuid` | 阅读单篇文章 |
| 图库 | `/gallery` | 浏览摄影图片 |
| 图库详情 | `/gallery/:id` | 查看图库内容 |
| 随笔 | `/notes` | 浏览随笔列表 |
| 随笔详情 | `/notes/:id` | 阅读单篇随笔 |
| 留言 | `/guestbook` | 查看并提交留言 |

实际路由以 `src/router` 配置为准。

## 目录说明

```text
src/
├─ api/          后端接口封装
├─ components/   首页、文章、图库、留言等业务组件
├─ layouts/      页面布局
├─ router/       前台路由
├─ stores/       Pinia 状态
├─ types/        业务类型
├─ utils/        请求、主题和资源工具
└─ views/        页面视图
```

## 相关项目

- `xiaolinlin-admin` 是博客后台管理端
- `xiaolinlin-node` 是 Express、PostgreSQL 和 AI 服务端