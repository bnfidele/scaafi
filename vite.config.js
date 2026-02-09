import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 5173,
    open: true,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: {
      host: 'localhost',
      port: 5173,
    },
    cors: true,
    watch: {
      usePolling: true,
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    cssMinify: true,
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1000,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['alpinejs', 'axios'],
        },
      },
    },
  },
  css: {
    postcss: './postcss.config.js',
    devSourcemap: true,
  },
  optimizeDeps: {
    include: ['alpinejs', 'axios'],
    force: false,
  },
})
