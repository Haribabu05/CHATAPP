import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  
  //should include the react and tailwindcss plugin to work in the project
  //very crucial for the react and tailwindcss
  plugins: [react(),tailwindcss()]
})
