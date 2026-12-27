import { defineConfig, loadEnv } from 'vite';
import process from 'node:process';
import react from '@vitejs/plugin-react';
import { devPages } from './scripts/dev-pages.mjs';
import { previewPages } from './scripts/preview-pages.mjs';
import { iconBundle } from './scripts/icon-bundle.mjs';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  const configuredUrl = env.VITE_SITE_URL;
  const siteUrl = vercelHost && (!configuredUrl || configuredUrl === 'https://ceylon-holidays.example')
    ? `https://${vercelHost}`
    : configuredUrl;
  return {
  define: {
    'import.meta.env.VITE_BUILD_YEAR': JSON.stringify(new Date().getFullYear()),
    ...(siteUrl ? { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) } : {}),
  },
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
  };
});
