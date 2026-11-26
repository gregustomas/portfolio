// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import icon from 'astro-icon';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // Pages stay static; only routes with `prerender = false` (src/pages/api/*) run in the Worker.
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile',
    platformProxy: { enabled: true },
  }),

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), icon()]
});
