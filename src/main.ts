// 监控要尽早初始化：放在所有 import 之前，才能抓到 Vue 挂载前后抛的错
import './utils/Aegis'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

// 字体：拉丁文用 Outfit，中文用霞鹜文楷，代码用 JetBrains Mono（都是本地打包，不走外网）
import '@fontsource-variable/outfit'
import 'lxgw-wenkai-screen-webfont/lxgwwenkaiscreen.css'
import '@fontsource/jetbrains-mono/400.css'

import App from './App.vue'
import router from './router'
import { trackPageStay } from './composables/usePageStay'
import { trackPageView } from './composables/usePageView'
import './style/style.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// 每个页面的停留时长（切路由 / 切后台时结算上报）
trackPageStay(router)

// 每次切页记一条访问（后台「内容类型占比」饼图的数据来源）
trackPageView(router)

app.mount('#app')
