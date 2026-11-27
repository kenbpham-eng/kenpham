import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/static';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.kenpham.ca',
  // The standalone project pages were retired; old links open that project on the homepage
  redirects: {
    '/the-hall-pass': '/#thehallpass',
    '/that-which-is-heard': '/#thatwhichisheard',
    '/halfway-broken': '/#halfwaybroken'
  },
  adapter: vercel({
    webAnalytics: { enabled: false }
  }),
  integrations: [sitemap()]
});