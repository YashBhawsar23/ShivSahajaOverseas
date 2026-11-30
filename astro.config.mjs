import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { SITE_CONFIG } from './src/config/site';

// https://astro.build/config
export default defineConfig({
  site: SITE_CONFIG.siteUrl,
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel(),
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      filter: (page) => {
        const pathname = new URL(page, SITE_CONFIG.siteUrl).pathname.replace(/\/+$/, '') || '/';
        if (!SITE_CONFIG.features.enableImport && pathname === '/import') {
          return false;
        }
        if (!SITE_CONFIG.features.enableGlobalTrade && (pathname === '/trade' || pathname === '/export')) {
          return false;
        }
        return true;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
