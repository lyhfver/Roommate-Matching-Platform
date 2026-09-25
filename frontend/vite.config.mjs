import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// 说明：.mjs 配置由 Vite 直接加载（不经 esbuild 转译）；
// build.minify=false 避免调用 esbuild 子进程，兼容受限环境。
// 常规部署环境可移除 minify 配置以获得压缩产物。
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:8080', changeOrigin: true },
      '/uploads': { target: 'http://localhost:8080', changeOrigin: true }
    }
  },
  build: {
    minify: false
  }
})
