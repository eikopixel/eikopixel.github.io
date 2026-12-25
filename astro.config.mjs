// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Collapse whitespace to a single space (pre-7 behavior) instead of
  // JSX-style removal, which glued text to adjacent inline elements.
  compressHTML: true,
  site: 'https://www.eikopixel.org',
  integrations: [vue(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
