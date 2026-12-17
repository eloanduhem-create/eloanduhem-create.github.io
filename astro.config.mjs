import { defineConfig } from 'astro/config';

// Static site. "file" format keeps the same addresses as before: /hofmann.html, /hofmann-cat.html
export default defineConfig({
  site: 'https://requenaoffice.com',
  output: 'static',
  build: { format: 'file' },
  trailingSlash: 'never',
});
