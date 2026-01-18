import DefaultTheme from 'vitepress/theme'
import { RuButton } from '@ru-ui/components'

// 引入组件库的 CSS (如果没有这行，按钮就没有样式)
// 注意：这里引用的是打包后的路径，确保你根目录运行过 pnpm build
import '@ru-ui/components/es/index.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 注册全局组件
    app.use(RuButton)
  }
}
