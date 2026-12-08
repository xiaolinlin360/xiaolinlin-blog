import type { Router } from 'vue-router'
import { http } from '@/utils/http'

/**
 * 每次切换页面，往后端记一条访问。
 *
 * 只上报 path，不涉及任何个人信息（不传 IP / UA / referer），
 * 后台用 path 前缀区分：文章 / 图库 / 随笔 / 留言板 / 首页。
 *
 * 原则：统计挂了不能影响用户浏览，所以失败一律吞掉，不弹任何提示。
 */
export const trackPageView = (router: Router) => {
  router.afterEach((to) => {
    http('POST', '/stats/visit', { path: to.path }).catch(() => {})
  })
}
