import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/005/',
  plugins: [
    tailwindcss(),
  ],
})