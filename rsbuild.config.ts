import { defineConfig } from '@rsbuild/core'
import { pluginVue } from '@rsbuild/plugin-vue'
import path from 'path'

const resolve = (dir: string) => path.join(__dirname, dir)

export default defineConfig({
  plugins: [pluginVue()],
  resolve: {
    alias: {
      '@': resolve('/src')
    }
  }
})
