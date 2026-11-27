// Runs after `astro build` (see package.json). The Vercel adapter only sets browser caching for Astro's
// own hashed files (/_astro). This adds rules for the files in public/, which keep stable names:
//  - fonts never change, so browsers keep them for a year
//  - stills, clips and images are reused for a day, then refreshed in the background for a week;
//    replacing a file under the same name reaches returning visitors within a day
// Pages and /data/projects.json are left alone, so content edits show up immediately.
import { readFileSync, writeFileSync } from 'node:fs';

const CONFIG = new URL('../.vercel/output/config.json', import.meta.url);
const ONE_DAY = 60 * 60 * 24;
const ONE_YEAR = ONE_DAY * 365;

const rules = [
  { folders: ['fonts'], value: `public, max-age=${ONE_YEAR}, immutable` },
  { folders: ['media', 'portfolio', 'images'], value: `public, max-age=${ONE_DAY}, stale-while-revalidate=${ONE_DAY * 7}` },
];

const config = JSON.parse(readFileSync(CONFIG, 'utf8'));
const routes = config.routes ?? [];
// Insert next to the adapter's own /_astro caching rule, which sits before the filesystem handler
const anchor = routes.findIndex((route) => route.src?.startsWith('^/_astro') && route.headers);
if (anchor === -1) throw new Error('add-cache-headers: could not find the /_astro caching route');

const newRoutes = rules.map(({ folders, value }) => ({
  src: `^/(?:${folders.join('|')})(?:/(.*))$`,
  headers: { 'cache-control': value },
  continue: true,
}));
routes.splice(anchor + 1, 0, ...newRoutes);
writeFileSync(CONFIG, JSON.stringify({ ...config, routes }, null, '\t'));
console.log(`add-cache-headers: added ${newRoutes.length} caching rules`);
