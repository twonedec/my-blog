// @ts-check
import { defineConfig } from 'astro/config';
import remarkGfm from 'remark-gfm';

export default defineConfig({
  site: 'https://dadanote.net',
  trailingSlash: 'always',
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
