import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    resolve: {
      alias: {
        // '@/...' apunta a src/ (mismo alias en jsconfig.json para el editor).
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: env.VITE_API_PROXY_TARGET || 'https://localhost:44312',
          changeOrigin: true,
          secure: false,
          // Si la API no responde, cerrar la petición con 502 en lugar de dejarla colgada.
          configure: (proxy) => {
            proxy.on('error', (err, req, res) => {
              if (res.headersSent) return
              res.writeHead(502, { 'Content-Type': 'application/json' })
              res.end(JSON.stringify({ title: 'MoviesStoreApi no disponible', detail: err.message }))
            })
          },
        },
      },
    },
  }
})
