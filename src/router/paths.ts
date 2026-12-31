// 路由和构建时的首屏资源清单共用，键名对应 src/views 下的组件。
export const viewPaths = {
  HomeView: '/blog',
  ArticleView: '/article',
  ArticleDetailView: '/article/:uuid',
  GalleryView: '/gallery',
  GalleryDetailView: '/gallery/:id',
  NotesView: '/notes',
  NoteDetailView: '/notes/:id',
  GuestbookView: '/guestbook',
} as const
