import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { devPages } from './scripts/dev-pages.mjs';
import { previewPages } from './scripts/preview-pages.mjs';
import { iconBundle } from './scripts/icon-bundle.mjs';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  define: { 'import.meta.env.VITE_BUILD_YEAR': JSON.stringify(new Date().getFullYear()) },
  server: { port: 5174, strictPort: true, watch: { ignored: ['**/.cache/**', '**/dist/**'] } },
  preview: { port: 5173, strictPort: true },
  plugins: [devPages(), previewPages(), iconBundle(), react(), tailwindcss()],
  build: {
    sourcemap: false,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const modulePath = id.replaceAll('\\', '/');
          if (modulePath.includes('/node_modules/react-dom/')) return 'react-dom';
          if (modulePath.includes('/node_modules/react/') || modulePath.includes('/node_modules/scheduler/'))
            return 'react-core';
          if (
            modulePath.includes('/node_modules/react-router/') ||
            modulePath.includes('/node_modules/react-router-dom/')
          )
            return 'router';
        },
      },
    },
  },
});
