import { defineConfig } from 'vite';

// Separate entry point and build directory. Only a deploy preview adds this
// directory to the static export. Never copy the site's public directory.
export default defineConfig({
  base: '/watch/',
  publicDir: false,
  css: { postcss: { plugins: [] } },
  build: { outDir: '../../dist/watch', emptyOutDir: false },
  preview: { headers: { 'X-Robots-Tag': 'noindex, nofollow, noarchive' } },
});
