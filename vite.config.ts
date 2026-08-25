import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'

// `base` must match the GitHub Pages sub-path (https://<user>.github.io/<repo>/).
// CI sets VITE_BASE; unset for local dev and custom domains.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') },
  },
  server: {
    // Vite rejects unrecognised Host headers; allow quick-tunnel domains so the
    // dev server can be shared for review. Dev-only — no effect on the build.
    allowedHosts: ['.trycloudflare.com', '.ngrok-free.app', '.loca.lt'],
  },
})
