import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { blogPlugin } from './scripts/blog.mjs'

export default defineConfig({
  base: '/',
  plugins: [tailwindcss(), react(), blogPlugin()],
})
