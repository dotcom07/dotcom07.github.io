import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://dotcom07.github.io',
  redirects: {
    '/series/wasmtime-internals': 'https://dotcom07.github.io/learn-wasmtime/',
    '/ko/series/wasmtime-internals': 'https://dotcom07.github.io/learn-wasmtime/ko/',
  },
  integrations: [sitemap()],
  image: { layout: 'constrained', responsiveStyles: true },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    },
  },
});
