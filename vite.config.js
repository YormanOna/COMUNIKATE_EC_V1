import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { sitePaths } from './src/data/siteRoutes.js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  ssgOptions: {
    dirStyle: 'nested',
    includedRoutes: () => sitePaths,
  },
})
