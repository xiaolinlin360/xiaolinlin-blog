import Aegis from 'aegis-web-sdk'

/**
 * 腾讯云 RUM（Aegis）前端监控。
 *
 * 在 main.ts 第一行引入，越早初始化越全：Vue 挂载前后抛的错、首屏资源加载失败都能抓到。
 * 初始化一次，所有页面自动生效——PV、JS 报错、接口测速、静态资源、Web Vitals 都不用再写代码。
 */
const UIN_KEY = 'yike-uin'

// 匿名访客 ID：第一次访问生成，之后一直复用。监控后台能按它把同一个人的多次访问串起来
let uin = ''
try {
  uin = localStorage.getItem(UIN_KEY) || ''
  if (!uin && typeof crypto.randomUUID === 'function') {
    uin = `anon-${crypto.randomUUID()}`
    localStorage.setItem(UIN_KEY, uin)
  }
} catch {
  // 禁用存储时跳过访客 ID 持久化，避免监控阻断博客启动。
}

export const aegis = new Aegis({
  id: import.meta.env.VITE_AEGIS_ID, // 应用 ID
  uin, // 用户唯一标识
  hostUrl: import.meta.env.VITE_AEGIS_URL, // 上报域名（大陆用 rumt-zh.com）
  spa: true, // 路由切一次自动算一次 PV
  reportApiSpeed: true, // 接口测速 + 接口异常
  reportAssetSpeed: true, // 静态资源测速/加载失败
  env: import.meta.env.MODE, // development / production，后台分开看
  debug: import.meta.env.DEV, // 本地在控制台打印上报日志
})
