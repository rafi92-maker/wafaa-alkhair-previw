import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  build: { outDir: 'dist', emptyOutDir: true, rollupOptions: { input: resolve(__dirname, 'index-new.html') } },
  publicDir: 'public'
});
