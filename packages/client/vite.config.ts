import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const demo = env.VITE_DEMO_MODE === 'true'

  return {
    plugins: [react(), tailwindcss()],
    server: demo ? {} : {
      proxy: {
        "/api": {
          target: "http://localhost:3002",
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/,'')
        },"/assets": {
          target: "http://localhost:8787",
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/assets/,'')
        }
      },
      port:5174,
      strictPort: true
    },
    preview: demo ? {} : undefined,
  }
})
