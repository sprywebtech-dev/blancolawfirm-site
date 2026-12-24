// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Old WordPress URLs → new ones. Written to dist/_redirects as 301s at build time.
const redirects = {
  '/mosnica-muehsam/': '/monica-muehsam/',
};

/** Writes `redirects` into dist/_redirects as real 301s, after the hand-written rules in public/_redirects. */
function cloudflareRedirects() {
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:build:done': (/** @type {{ dir: URL }} */ { dir }) => {
        const file = new URL('_redirects', dir);
        const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trimEnd() : '';
        const lines = ['', '# Generated at build time from `redirects` in astro.config.mjs'];
        for (const [from, to] of Object.entries(redirects)) {
          lines.push(`${from}  ${to}  301`);
          if (from.endsWith('/')) lines.push(`${from.slice(0, -1)}  ${to}  301`);
        }
        fs.writeFileSync(file, `${existing}\n${lines.join('\n')}\n`);
      },
    },
  };
}

export default defineConfig({
  site: 'https://theblancolawfirm.com',
  trailingSlash: 'ignore', // 'always' makes `astro dev` 404 on /about; the build output is the same
  build: { format: 'directory' },
  redirects,
  integrations: [sitemap({ filter: (page) => !/\/(thank-you|404|mosnica-muehsam)\/$/.test(page) }), cloudflareRedirects()],
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
});
