/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // relativní cesty → sestavená appka funguje z libovolné složky / hostingu
  base: './',
  test: { environment: 'node' },
})
