import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://baguio-heritage-guide.vercel.app',
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
});