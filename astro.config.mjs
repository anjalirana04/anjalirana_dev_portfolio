import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel sets this to the project's production domain, so a custom domain is picked up on the next deploy.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4321',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
