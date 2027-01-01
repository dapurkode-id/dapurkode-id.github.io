import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dapurkode.id',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: { shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' }, defaultColor: 'light-dark()' } },
  redirects: {
    // Alamat Indonesia sebelum bahasa Inggris menjadi bahasa utama.
    '/kontak-kami': '/id/kontak-kami',
    '/articles/apakah-flutter-layak-untuk-dipelajari': '/id/articles/apakah-flutter-layak-untuk-dipelajari',
    '/articles/apakah-jquery-masih-diperlukan-untuk-saat-ini': '/id/articles/apakah-jquery-masih-diperlukan-untuk-saat-ini',
    '/articles/ini-dia-14-strategi-digital-marketing-yang-cocok-diterapkan': '/id/articles/ini-dia-14-strategi-digital-marketing-yang-cocok-diterapkan',
    '/articles/mitos-seo-yang-merugikan-website-anda': '/id/articles/mitos-seo-yang-merugikan-website-anda',
    '/articles/page/2': '/id/articles',
    '/portfolios/cermin-pintar-telliframe': '/id/portfolios',
    '/portfolios/e-book-analisis-beban-kerja-setda-prov-bali': '/id/portfolios',
    // Alamat Inggris yang sempat tayang di bawah /en.
    '/en': '/',
    '/en/contact': '/contact',
    '/en/articles': '/articles',
    '/en/articles/is-flutter-worth-learning': '/articles/is-flutter-worth-learning',
    '/en/articles/is-jquery-still-needed-today': '/articles/is-jquery-still-needed-today',
    '/en/articles/14-digital-marketing-strategies-to-apply': '/articles/14-digital-marketing-strategies-to-apply',
    '/en/articles/seo-myths-that-hurt-your-website': '/articles/seo-myths-that-hurt-your-website',
    '/en/portfolios': '/portfolios',
    '/en/portfolios/aplikasi-rama-shinta': '/portfolios/aplikasi-rama-shinta',
    '/en/portfolios/bizmart-point-of-sales': '/portfolios/bizmart-point-of-sales',
    '/en/portfolios/profile-company-d-modern-interior': '/portfolios/profile-company-d-modern-interior',
  },
});
