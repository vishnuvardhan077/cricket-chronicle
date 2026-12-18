import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function renameAppHtmlPlugin() {
  return {
    name: 'rename-app-html-to-index',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const appHtml = path.join(distDir, 'app.html');
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(appHtml)) {
        fs.copyFileSync(appHtml, indexHtml);
        fs.unlinkSync(appHtml);
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), renameAppHtmlPlugin()],
  server: {
    open: '/app.html',
  },
  build: {
    rollupOptions: {
      input: path.resolve(__dirname, 'app.html'),
    },
  },
});
