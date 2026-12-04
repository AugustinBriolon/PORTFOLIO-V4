import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://august1.dev',
  vite: { plugins: [tailwindcss()] },
});
