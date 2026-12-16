import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { prerenderSeo } from './scripts/prerenderSeo.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    prerenderSeo(),
  ],
  base: '/gc-client/',
})
