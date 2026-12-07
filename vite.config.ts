/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import pkg from './package.json'

export default defineConfig({
  plugins: [react()],
  // relativní cesty → sestavená appka funguje z libovolné složky / hostingu
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  test: { environment: 'node' },
})
