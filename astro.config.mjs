import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://conduitgroup.us',
  output: 'static',
  integrations: [tailwind()],
  build: {
    format: 'file',
  },
});
