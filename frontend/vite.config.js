import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The design kit (system.css, motion, moments, diagrams) is served as plain files from public/assets,
// so Vite's own build output goes to dist/static to keep the two apart.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      // the Express API (backend/) during development
      '/api': { target: 'http://localhost:5000', changeOrigin: true },
    },
  },
  build: {
    assetsDir: 'static',
  },
});
