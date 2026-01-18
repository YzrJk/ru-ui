import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

export default defineConfig({
  build: {
    // 打包输出目录
    outDir: 'es',
    // 库模式配置
    lib: {
      entry: 'index.ts',
      name: 'RuUI', // <--- 这里的全局变量名也改一下
      fileName: 'index',
      formats: ['es', 'umd', 'cjs']
    },
    rollupOptions: {
      // 确保外部化处理那些你不想打包进库的依赖
      external: ['vue'],
      output: {
        // 在 UMD 构建模式下为这些外部化的依赖提供一个全局变量
        globals: {
          vue: 'Vue'
        }
      }
    }
  },
  plugins: [
    vue(),
    dts({
      entryRoot: './', // 指定类型文件的根目录
      outDir: ['es/src'], // 类型文件输出目录
      tsconfigPath: '../../tsconfig.json' // 指定 tsconfig 文件路径
    })
  ]
})
