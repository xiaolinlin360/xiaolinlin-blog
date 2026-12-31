import { createRouter, createWebHistory } from 'vue-router'
import { viewPaths } from './paths'
// import HomeView from '@/views/HomeView.vue'
// import ArticleView from '@/views/ArticleView.vue'
// import PagePlaceholder from '@/views/PagePlaceholder.vue'

// 首页和博客做了，其余先用占位组件
const routes = [
  // ① 访问根路径 / 时直接重定向到 /blog
  { path: '/', redirect: viewPaths.HomeView },

  // ② 全部改为懒加载
  {
    path: viewPaths.HomeView,
    name: 'blog',
    component: () => import('@/views/HomeView.vue'),
    // component: () => import('@/views/BlogView.vue'),
    meta: { title: '博客' },
  },
  {
    // 列表页：/article，分类筛选走 ?top=xxx
    path: viewPaths.ArticleView,
    name: 'article',
    component: () => import('@/views/ArticleView.vue'),
    meta: { title: '文章' },
  },
  {
    // 详情页：/article/<uuid>，跟列表用 query 区分开，不会打架
    path: viewPaths.ArticleDetailView,
    name: 'article-detail',
    component: () => import('@/views/ArticleDetailView.vue'),
    meta: { title: '文章详情' },
  },
  {
    path: viewPaths.GalleryView,
    name: 'gallery',
    component: () => import('@/views/GalleryView.vue'),
    meta: { title: '图库' },
  },
  {
    // 相册内页：/gallery/<相册id>
    path: viewPaths.GalleryDetailView,
    name: 'gallery-detail',
    component: () => import('@/views/GalleryDetailView.vue'),
    meta: { title: '相册' },
  },
  {
    path: viewPaths.NotesView,
    name: 'notes',
    component: () => import('@/views/NotesView.vue'),
    meta: { title: '随笔' },
  },
  {
    // 随笔详情：/notes/<随笔id>，正文是 markdown
    path: viewPaths.NoteDetailView,
    name: 'note-detail',
    component: () => import('@/views/NoteDetailView.vue'),
    meta: { title: '随笔' },
  },
  {
    path: viewPaths.GuestbookView,
    name: 'guestbook',
    component: () => import('@/views/GuestbookView.vue'),
    meta: { title: '留言' },
  },

  // ③ 兜底 404（可选，强烈建议）
  // {
  //   path: '/:pathMatch(.*)*',
  //   name: 'not-found',
  //   component: () => import('@/views/NotFound.vue'),
  // },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (to, from, savedPosition) => {
    // 带 #锚点 的跳转（比如点随笔目录）滚到那个标题，别回顶
    if (to.hash) return { el: to.hash, top: 88 }
    // 其它情况切页回顶部
    return savedPosition ?? { top: 0 }
  },
})

export default router
