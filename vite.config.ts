import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Relative paths work both under github.io/<repo>/ and at the root of a custom domain.
  base: './',
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: './src/test-setup.ts' },
})
