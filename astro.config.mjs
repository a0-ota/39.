import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [mdx()],
  site: 'https://a0-ota.github.io',
  base: '/39.',
  output: 'static'
});
