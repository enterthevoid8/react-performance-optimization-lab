import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

const compilerEnabled = process.env.REACT_COMPILER === 'true';
const analyze = process.env.ANALYZE === 'true';

export default defineConfig({
  plugins: [
    react({
      babel: compilerEnabled ? { plugins: ['babel-plugin-react-compiler'] } : undefined,
    }),
    analyze &&
      visualizer({
        filename: 'stats.html',
        gzipSize: true,
        brotliSize: true,
        open: false,
      }),
  ].filter(Boolean),
  define: {
    __REACT_COMPILER_ENABLED__: JSON.stringify(compilerEnabled),
  },
  build: {
    target: 'es2022',
    sourcemap: true,
    cssCodeSplit: true,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react')) return 'react-vendor';
          if (id.includes('node_modules/web-vitals')) return 'observability';
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    coverage: {
      reporter: ['text', 'html'],
      include: ['src/core/**/*.{js,jsx}', 'src/features/**/utils.js'],
    },
  },
});
