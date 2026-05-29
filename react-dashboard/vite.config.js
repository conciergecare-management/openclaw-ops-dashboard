import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
  server: {
    port: 5177,
    strictPort: false,
    proxy: {
      '/session-amplifier': {
        target: process.env.SESSION_AMPLIFIER_BASE_URL || 'http://localhost:8477',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/session-amplifier/, ''),
      },
    },
  },
});
