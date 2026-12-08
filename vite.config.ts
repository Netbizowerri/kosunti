import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      // Split the router and animation libraries out of the entry chunk so the
      // first paint does not wait on code only needed after navigation.
      // Vite 8 bundles with Rolldown, which replaces `manualChunks` with
      // `output.codeSplitting.groups`.
      rollupOptions: {
        output: {
          codeSplitting: {
            groups: [
              {name: 'router', test: /node_modules[\\/]react-router/, priority: 30},
              {name: 'motion', test: /node_modules[\\/]motion[\\/]/, priority: 30},
              {name: 'react', test: /node_modules[\\/]react(-dom)?[\\/]/, priority: 20},
              {name: 'vendor', test: /node_modules/, priority: 10},
            ],
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});