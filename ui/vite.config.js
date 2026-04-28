import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: process.env.VITE_BASE_URL || '/h2o-ai-transformation-playbooks/',
  plugins: [react(), tailwindcss()],
})
