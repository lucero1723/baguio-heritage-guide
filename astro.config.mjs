import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://baguio-heritage-guide.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});