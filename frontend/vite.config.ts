/// <reference types="vite/client" />

import {defineConfig, loadEnv} from 'vite'
import react from "@vitejs/plugin-react"

import mdx from '@mdx-js/rollup'

export default defineConfig(({mode}) => {
  // Lädt Umgebungsvariablen aus Dateien wie .env.production
  const env = loadEnv(mode, process.cwd(), '')
  const port = env.FRONTEND_PORT ? Number(env.FRONTEND_PORT) : 3000 // Nutzt VITE_PORT oder einen Fallback,
  const backendPort = env.BACKEND_PORT ? Number(env.BACKEND_PORT) : 3001

  return {
    plugins: [
      {enforce: 'pre', ...mdx()},
      react({include: /\.(mdx|js|jsx|ts|tsx)$/}),
    ],
    preview: {
      port
    },
    server: {
      port,
      proxy: {
        '/api': {
          target: `http://localhost:${backendPort}`,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    }
  }
})
