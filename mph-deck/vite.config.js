import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: true,
    port: 5176,
  },
  preview: {
    allowedHosts: true,
    port: 5176,
  },
})
