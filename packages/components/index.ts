import { RuButton } from './button/index'
import type { App } from 'vue'

// 1. 把所有组件存到一个数组里 (以后有了 Icon, Input 也往里放)
const components = [RuButton]

// 2. 定义一个 install 方法
const install = (app: App) => {
  components.forEach(component => {
    // 遍历注册所有组件
    app.use(component as any)
  })
}

// 3. 导出名为 RuUI 的对象 (给 app.use 用)
export default {
  install
}

// 4. 保持原来的按需导出 (给 treeshaking 用)
export * from './button/index'
