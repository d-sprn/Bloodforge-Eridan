import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),   // <-- ключевой фикс
      // если есть другие алиасы, добавляй сюда же
    },
  },

  // опционально: для production-билда
  build: {
    rollupOptions: {
      // если в будущем будут внешние модули, сюда можно добавить
    },
  },
})