import type { Router } from 'vue-router'
import { aegis } from '@/utils/Aegis'

/**
 * 页面停留时长（每个页面一组数据）。
 *
 * 注意这里是 SPA：切路由不会触发 unload，所以不能靠 beforeunload 算，
 * 那个在手机上根本不触发。正确做法是「进页面打点 → 离开时结算」，
 * 离开有两种：切到别的路由、切到后台/关标签页（visibilitychange）。
 */
export const trackPageStay = (router: Router) => {
  let path = router.currentRoute.value.fullPath
  let enteredAt = performance.now()

  /**
   * 结算当前这一段停留。
   * - <1s 不报：多半是误点或刷新，报了会污染均值
   * - 截到 60000：Aegis 的自定义测速只接受 0~60000ms，挂机半小时不截断会被丢掉
   */
  const settle = (to: string) => {
    const duration = performance.now() - enteredAt
    if (duration > 1000) {
      aegis.reportTime({
        name: 'page_stay:页面停留时长',
        duration: Math.min(Math.round(duration), 60000),
        ext1: path, // 哪个页面
        ext2: to, // 去哪了（hidden = 切后台或关掉）
      })
    }
  }

  // 切路由：先把上一页结算掉，再从新页面重新计时
  router.afterEach((to) => {
    settle(to.fullPath)
    path = to.fullPath
    enteredAt = performance.now()
  })

  // 切后台 / 关页：最后一段也要算上，否则最长的那段会丢
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'hidden') return
    settle('hidden')
    enteredAt = performance.now() // 回到前台继续计新的一段
  })
}
