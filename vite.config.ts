import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,
    host: true,

    proxy: {
      '/api': {
        target: 'http://192.168.25.103:8081/insta-scrapper',
        changeOrigin: true,
        secure: false,
      },
    },
  },

  build: {
    target: 'ES2020',
    outDir: 'dist',
  },
})