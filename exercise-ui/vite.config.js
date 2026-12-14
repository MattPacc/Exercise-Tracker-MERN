import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The REST API runs on port 3000 (see exercise-rest). In development, Vite
// forwards /exercises requests to it, so the UI can use relative URLs.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/exercises': 'http://localhost:3000',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});
