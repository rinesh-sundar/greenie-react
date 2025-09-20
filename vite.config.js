import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/greenie-react/',  // <-- add leading and trailing slash
  plugins: [
    react(),
    tailwindcss(),
  ],
})
