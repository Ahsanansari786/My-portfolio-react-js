import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {base: '/My-portfolio-react-js/',
    apply: 'serve',
  },
  plugins: [react()],
})
