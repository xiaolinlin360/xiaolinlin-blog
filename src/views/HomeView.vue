<template>
  <div class="home-layout">
    <!-- ① 左栏 -->
    <aside class="side side-left">
      <SideCard class="blog-stats" title="博客统计">
        <div class="stat-row card-content">
          <div v-for="item in stats" :key="item.label" class="stat">
            <span class="label">{{ item.label }}</span>
            <span class="value">{{ item.value }}</span>
          </div>
        </div>
      </SideCard>

      <SideCard title="技术信息">
        <div class="card-content">
          <ul class="info-list">
            <li v-for="item in infos" :key="item.label">
              <span class="label">{{ item.label }}</span>
              <span class="value">{{ item.value }}</span>
            </li>
          </ul>
          <!-- 用原生 details，不需要写折叠逻辑 -->
          <details class="build-info" open>
            <summary @click.prevent="buildOpen = !buildOpen" :class="{ 'is-open': buildOpen }">
              展开构建信息
            </summary>
            <div class="build-collapse" :class="{ 'is-open': buildOpen }">
              <div class="build-grid">
                <div v-for="item in builds" :key="item.name" class="build">
                  <span class="name">{{ item.name }}</span>
                  <span class="version">{{ item.version }}</span>
                </div>
              </div>
            </div>
          </details>
        </div>
      </SideCard>

      <SideCard title="一言">
        <div class="card-content">
          <p class="quote">{{ quote.text }}</p>
          <p class="from">—— {{ quote.from }}</p>
        </div>
      </SideCard>

      <SideCard title="欢迎">
        <div class="card-content">
          <p class="welcome">{{ welcome }}</p>
        </div>
      </SideCard>

      <!-- 预留广告位 -->
    </aside>

    <!-- ② 中栏 -->
    <main class="middle">
      <HeroSection />
      <ArticleList />
    </main>

    <!-- ③ 右栏 -->
    <aside class="side side-right">
      <TechWall />
    </aside>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getBlogStats, type BlogStats } from '@/api/article'
import SideCard from '@/components/home/SideCard.vue'
import TechWall from '@/components/home/TechWall.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import ArticleList from '@/components/home/ArticleList.vue'

const buildOpen = ref(false)
const summary = ref<BlogStats>()
const stats = computed(() => {
  const { runningDays, daysSincePost, wordCount } = summary.value ?? {}
  const lastPost = daysSincePost === 0 ? '今天' : `${daysSincePost} 天前`
  const words = wordCount && wordCount >= 10000 ? `${(wordCount / 10000).toFixed(2)} 万` : wordCount
  return [
    { label: '运营时长', value: runningDays == null ? '—' : `${runningDays} 天` },
    { label: '上次更新', value: daysSincePost == null ? '—' : lastPost },
    { label: '总字数', value: words ?? '—' },
  ]
})

onMounted(async () => {
  try {
    summary.value = await getBlogStats()
  } catch (error) {
    console.error('获取博客统计失败', error)
  }
})

const infos = [
  { label: '图片存储', value: '自建 /data 目录' },
  { label: '软件协议', value: 'MIT' },
  { label: '文章许可', value: 'CC BY-NC-SA 4.0' },
  { label: '规范域名', value: 'xiaolinlin.xyz' },
]

// 这里放你自己的栈，不是他的（他的是 Nuxt / Content）
const builds = [
  { name: 'Vue', version: '3.5' },
  { name: 'Vite', version: '8.3' },
  { name: 'TypeScript', version: '6.0' },
  { name: 'Express', version: '5.2' },
  { name: 'PostgreSQL', version: '16' },
  { name: 'giscus', version: '3.1' },
]

const quote = {
  text: '岂不闻？天无绝人之路，只要我想走，路就在脚下！',
  from: '大爱仙尊《蛊真人》',
}

const welcome = '欢迎来自地球的朋友 🌏'
</script>

<style scoped lang="scss">
/* 三栏：左 300 / 中间自适应 / 右 300 */
.home-layout {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr) 300px;
  gap: 40px;
  align-items: start;
}

/* 左栏里的卡片竖着排 */
.side-left {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.card-content {
  border: 1px solid $my-border-color;
  box-shadow: 0 3px 8px $my-shadow-color;
  padding: 16px;
  border-radius: 20px;
}
/* ---------- 博客统计 ---------- */
.stat-row {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  text-align: center;

  .stat {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .label {
    font-size: 12px;
    color: $my-text-light;
  }

  .value {
    font-size: 15px;
    font-weight: 600;
    color: $my-text-main;
  }
}

/* ---------- 技术信息 ---------- */
.info-list {
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 13px;
    line-height: 2;

    .label {
      color: $my-text-sub;
    }

    .value {
      color: $my-text-main;
      text-align: right;
    }
  }
}

.build-info {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed $my-border-color;

  summary {
    font-size: 12px;
    color: $my-text-light;
    text-align: center;
    cursor: var(--cur-pointer), pointer;
    list-style: none;

    &::before {
      content: '▾ ';
      display: inline-block;
      transition: transform 0.3s ease;
    }
    &.is-open::before {
      transform: rotate(180deg);
    }

    &::-webkit-details-marker {
      display: none;
    }
  }
}
/* ▼▼▼ 新增：折叠包裹层的过渡 ▼▼▼ */
.build-collapse {
  max-height: 0;
  overflow: hidden; // 文字溢出隐藏，正是你要的
  transition: max-height 0.4s linear;

  &.is-open {
    max-height: 200px; // 略大于内容实际高度即可
  }
}
.build-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 8px;
  margin-top: 12px;
  text-align: center;

  .build {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .name {
    font-size: 12px;
    color: $my-text-light;
  }

  .version {
    font-size: 13px;
    font-weight: 600;
    color: $my-text-main;
  }
}

/* ---------- 一言 ---------- */
.quote {
  font-size: 13px;
  line-height: 1.9;
  color: $my-text-main;
}

.from {
  margin-top: 8px;
  font-size: 12px;
  text-align: right;
  color: $my-text-light;
}

/* ---------- 欢迎 ---------- */
.welcome {
  font-size: 13px;
  color: $my-text-main;
}

/* ---------- 中栏 / 右栏 ---------- */
.middle {
  min-height: 90vh;
}

.middle-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 90vh;
  border: 1px dashed $my-border-color;
  border-radius: 20px;
  background-color: $my-bg-card;
  font-size: 13px;
  color: $my-text-light;
}

/* 左右两栏粘住不跟页面滚走，只有中栏的内容在滚。
   能粘住靠的是上面 .home-layout 的 align-items: start：
   侧栏高度就等于自己的内容高度，底下才有空间让它往下滑。 */
.side-left,
.side-right {
  position: sticky;
  top: 88px; /* 顶栏 64px + 留 24px 缝 */
}

/* ---------- 响应式：窄屏只保留统计卡片 ---------- */
@media (max-width: 1340px) {
  .home-layout {
    grid-template-columns: 300px minmax(0, 1fr);
  }

  .side-right {
    display: none;
  }
}

@media (max-width: 1000px) {
  .home-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  /* 让统计卡片排在个人介绍和文章列表之间。 */
  .middle {
    display: contents;
  }
  .side-left {
    position: static;
    grid-row: 2;

    > :not(.blog-stats) {
      display: none;
    }
  }
}
/* 背景插画会从卡片后面透出来：垫一层近乎不透明的页面底色，
   保证左栏这些 13px 小字永远压在干净底上（不然人物正好糊在文字后面） */
.card-content {
  background-color: color-mix(in srgb, var(--my-bg-page) 86%, transparent);
}
</style>
