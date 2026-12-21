import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Only explicitly public VITE_* variables are available to client code.
export default defineConfig({
  plugins: [react()],
})
