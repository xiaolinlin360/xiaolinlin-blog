import type { Plugin } from 'vite'
import { viewPaths } from '../src/router/paths'

// 只列出本次导航需要的代码和样式。清单内联到 HTML，不额外发请求。
export function bootAssets(): Plugin {
  return {
    name: 'blog-boot-assets',
    transformIndexHtml(_html, { bundle, chunk }) {
      const common = new Set<string>()
      const pages: Record<string, string[]> = {}

      if (bundle && chunk) {
        // Vite 把入口、main.ts 和各路由拆成独立的动态入口。
        // 从指定入口只沿静态依赖走，避免把其他路由也算进去。
        const collect = (name: string, files: Set<string>) => {
          const part = bundle[name]
          if (part?.type !== 'chunk' || files.has(name)) return
          files.add(name)
          for (const css of part.viteMetadata?.importedCss ?? []) files.add(css)
          for (const dep of part.imports) collect(dep, files)
        }
        const entries = new Map<string, string>()
        for (const part of Object.values(bundle)) {
          if (part.type === 'chunk' && part.facadeModuleId) {
            entries.set(part.facadeModuleId.split('/').pop()!, part.fileName)
          }
        }
        collect(chunk.fileName, common)
        const main = entries.get('main.ts')
        if (main) collect(main, common)
        for (const [view, path] of Object.entries(viewPaths)) {
          const files = new Set<string>()
          const entry = entries.get(view + '.vue')
          if (entry) collect(entry, files)
          pages[path] = [...files].filter(file => !common.has(file))
        }
      } else {
        // 开发服务器按需编译，没有打包清单，统计直接请求的核心源码。
        for (const file of ['main.ts', 'App.vue', 'router/index.ts', 'style/style.scss']) {
          common.add('src/' + file)
        }
        for (const [view, path] of Object.entries(viewPaths)) {
          pages[path] = ['src/views/' + view + '.vue']
        }
      }
      return [{
        tag: 'script',
        attrs: { id: 'boot-assets', type: 'application/json' },
        children: JSON.stringify({ common: [...common], pages, home: viewPaths.HomeView }),
        injectTo: 'head',
      }]
    },
  }
}
