import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

// https://vite.dev/config/
export default defineConfig({
  // Images imported with a query (e.g. `?w=800&format=webp`) are resized and
  // re-encoded at build time, so the original PNG/JPEG sources stay untouched.
  plugins: [react(), imagetools()],
  base: '/',
  build: {
    assetsInlineLimit: 2048,
    // The lazily-loaded Three.js scene (~130 kB gzip) is intentionally its own chunk.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-dom/client', 'react-router-dom'],
          icons: ['react-icons', 'lucide-react'],
        },
      },
    },
  },
})
