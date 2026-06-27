import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Custom domain (kevinpaperairplanes.com) serves from the root, so base = '/'.
// If you ever preview at username.github.io/airplanepaper instead, set base to '/airplanepaper/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
