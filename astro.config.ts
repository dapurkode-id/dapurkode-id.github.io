import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dapurkode.id',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
