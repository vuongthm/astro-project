import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vuongthm.github.io',
  output: 'static',
  base: '/',
  trailingSlash: 'always',
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      themes: {
        light: 'min-light',
        dark: 'nord'
      }
    }
  }
});