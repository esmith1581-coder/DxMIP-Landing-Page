import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://<user>.github.io/DxMIP-Landing-Page/ on GitHub Pages.
  base: '/DxMIP-Landing-Page/',
  plugins: [react(), tailwindcss()],
})
