<template>
  <!-- 纯装饰层：不参与布局、不吃鼠标事件、不进无障碍树 -->
  <div class="backdrop-art" aria-hidden="true">
    <img :src="art" alt="" decoding="async" />
  </div>
</template>

<script setup lang="ts">
/**
 * 背景插画（半透明底纹）。
 */
import art from '@/assets/bg/acgn-girl.png'
</script>

<style scoped lang="scss">
.backdrop-art {
  position: fixed;
  /* 往左出一点血，人物不至于像贴着画框 */
  left: -12px;
  /* 稍微沉下去一点：让人物头顶避开左栏最后一张卡片的底边 */
  bottom: -40px;
  z-index: 0;
  /* 高度用 clamp 卡住：小屏不至于占满，大屏也不会顶到顶栏 */
  height: clamp(400px, 70vh, 620px);
  display: flex;
  align-items: flex-end;
  pointer-events: none;
  user-select: none;
  transition: height 0.3s ease;

  img {
    height: 100%;
    width: auto;
    opacity: var(--my-art-opacity);
  }
}

/* 窄屏收一收，别挡住正文 */
@media (max-width: 1100px) {
  .backdrop-art {
    height: clamp(300px, 48vh, 520px);
  }
}

@media (max-width: 760px) {
  .backdrop-art {
    height: clamp(240px, 38vh, 400px);
    left: -28px;
  }
}
</style>
