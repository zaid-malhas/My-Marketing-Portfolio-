import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  assetsInclude: ['**/*.glb'],
  server: {
    host: true,
    allowedHosts: true,
    fs: {
      strict: false,
    },
  },
});
