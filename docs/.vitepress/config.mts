import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Ru-UI',
  description: '一个很棒的 Vue3 组件库',
  themeConfig: {
    // 顶部导航
    nav: [
      { text: '首页', link: '/' },
      { text: '组件', link: '/button' } // 点击"组件"直接跳到按钮页
    ],

    // 左侧侧边栏
    sidebar: [
      {
        text: '基础组件',
        items: [
          // text 是显示的名字，link 是文件名（不带后缀）
          { text: 'Button 按钮', link: '/button' }
          // 以后有了 Input 就在这加：
          // { text: 'Input 输入框', link: '/input' },
        ]
      }
    ],

    socialLinks: [{ icon: 'github', link: 'https://github.com/YzrJk/ru-ui' }]
  }
})
