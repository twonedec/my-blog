// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkGfm from 'remark-gfm';

export default defineConfig({
  site: 'https://dadanote.net',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.includes('/dev-quant/') &&
        !page.includes('/tech-gear/') &&
        !page.includes('/travel-kids/') &&
        !page.includes('/life-policy/') &&
        !page.includes('/side-income/'),
    }),
  ],
  markdown: {
    gfm: false,
    remarkPlugins: [[remarkGfm, { singleTilde: false }]],
  },
  redirects: {
    '/dev-quant/': '/',
    '/tech-gear/': '/',
    '/travel-kids/': '/',
    '/life-policy/': '/',
    '/side-income/': '/',
  },
});
