import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portfolio.seindevstudio.web.id',
  output: 'static',
  build: {
    assets: '_astro'
  }
});
