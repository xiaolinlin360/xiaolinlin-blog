<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import BackToTop from '@/components/layout/BackToTop.vue'
import BackdropArt from '@/components/layout/BackdropArt.vue'
</script>

<template>
  <!-- 背景插画：固定贴着视口左下角，垫在所有内容下面 -->
  <BackdropArt />

  <!-- 顶栏 -->
  <SiteHeader />

  <!-- 内容 + 底栏包一层：给它 z-index，才能压在背景插画上面 -->
  <div class="page">
    <main class="site-main">
      <RouterView />
    </main>
    <!-- 底栏：备案信息 -->
    <SiteFooter />
  </div>

  <!-- 回到顶部：一只猫 -->
  <BackToTop />
</template>

<style scoped lang="scss">
.page {
  position: relative;
  z-index: 1;
}

.site-main {
  max-width: var(--my-content-width);
  margin: 0 auto;
  padding: 0px 30px;
  // padding: 32px 24px 0;
  /* 底部留给 footer 自己的 margin-top */
  min-height: calc(100vh - 64px - 140px);
}
</style>
