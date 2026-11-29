// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages (sitio de proyecto). Con dominio propio: site = 'https://dominio' y base = '/'.
  site: 'https://cahcodrilo.github.io',
  base: '/chickenrolla',
  build: { inlineStylesheets: 'always' },
  // esbuild en vez de lightningcss: este último pliega animation-timeline dentro del shorthand
  // `animation`, que Chrome rechaza, y se pierden los reveals ligados al scroll.
  vite: { build: { cssMinify: 'esbuild' } },
});
