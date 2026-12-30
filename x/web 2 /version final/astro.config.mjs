import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const base = process.env.ASTRO_BASE || '/';
const outDir = process.env.ASTRO_OUT_DIR || './dist';

export default defineConfig({
  base,
  outDir,
  prefetch: {
    defaultStrategy: 'viewport',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
