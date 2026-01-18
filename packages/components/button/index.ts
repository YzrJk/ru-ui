import Button from './Button.vue'
import type { App } from 'vue'

// 导出名为 RuButton
export const RuButton = Object.assign(Button, {
  install(app: App) {
    app.component(Button.name!, Button)
  }
})

export default RuButton
