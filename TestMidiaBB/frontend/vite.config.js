import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://fastapi:8000',
        changeOrigin: true
      },
      '/midias': {
        target: 'http://fastapi:8000',
        changeOrigin: true
      }
    },
    watch: {
      usePolling: true
    }
  }
})
