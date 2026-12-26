import { defineConfig } from 'astro/config';

// Live at https://bhavishjain7133.github.io/zaakhmi-alfaaz/
export default defineConfig({
  site: 'https://bhavishjain7133.github.io',
  base: '/zaakhmi-alfaaz',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
