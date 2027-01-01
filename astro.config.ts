import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dapurkode.id',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: { shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' }, defaultColor: 'light-dark()' } },
  redirects: {
    '/articles/page/2': '/articles',
    '/portfolios/cermin-pintar-telliframe': '/portfolios',
    '/portfolios/e-book-analisis-beban-kerja-setda-prov-bali': '/portfolios',
  },
});
