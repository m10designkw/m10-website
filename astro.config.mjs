import { defineConfig, passthroughImageService } from 'astro/config';

// SITE and BASE come from the GitHub Pages workflow.
// Until the custom domain is connected the site lives at
// https://m10designkw.github.io/m10-website/ (BASE=/m10-website).
const site = process.env.SITE || 'https://www.m10designkw.com';
const base = process.env.BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  image: { service: passthroughImageService() },
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'always' },
});
