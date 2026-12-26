import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { readFileSync } from 'node:fs';

// Use '/REPOSITORY/' for repository sites; use '/' for USERNAME.github.io or custom domains.
const basePath = process.env['PAGES_BASE_PATH'] || '/';
// Build-time source only: exported images are bundled locally, no Lovable server is needed at runtime.
const assetOrigin = 'https://id-preview--206ee9f0-b20e-4d73-9dfa-77da0b6816dc.lovable.app';
export default defineConfig({
  base: basePath,
  plugins: [react(), tailwindcss(), {
    name: 'static-pages-assets',
    async generateBundle() {
      for (const name of ['mountains', 'product', 'city']) {
        const pointer = JSON.parse(readFileSync(`src/assets/${name}.asset.json`, 'utf8'));
        const response = await fetch(`${assetOrigin}${pointer.url}`);
        if (!response.ok) throw new Error(`Could not bundle sample image: ${name}`);
        this.emitFile({ type: 'asset', fileName: `images/${pointer.original_filename}`, source: new Uint8Array(await response.arrayBuffer()) });
      }
    },
  }],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  build: { outDir: 'dist-pages', rollupOptions: { input: 'pages.html' } },
});
