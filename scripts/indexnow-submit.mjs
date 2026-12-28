#!/usr/bin/env node
// IndexNow submission for production deploys of https://jumpfde.dev
//
// Setup (once):
//   1. Generate a key: node -e "console.log(crypto.randomUUID().replace(/-/g,''))"
//   2. Put the key in public/<key>.txt containing only the key, so it is served at
//      https://jumpfde.dev/<key>.txt (IndexNow verifies ownership this way).
//   3. Set INDEXNOW_KEY=<key> in the deploy environment.
//
// Usage:
//   node scripts/indexnow-submit.mjs --dry-run     # list URLs, submit nothing (default if no key)
//   node scripts/indexnow-submit.mjs               # submit every URL in dist/sitemap-*.xml
//   node scripts/indexnow-submit.mjs https://jumpfde.dev/workflows/new-one/   # submit specific URLs
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const HOST = 'jumpfde.dev';
const SITE = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const DIST = new URL('../dist/', import.meta.url).pathname;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const explicit = args.filter((a) => a.startsWith('http'));
const key = process.env.INDEXNOW_KEY;

function urlsFromSitemaps() {
  if (!existsSync(DIST)) throw new Error('dist/ not found. Run the build first.');
  const urls = new Set();
  for (const f of readdirSync(DIST).filter((n) => /^sitemap-\d+\.xml$/.test(n))) {
    const xml = readFileSync(join(DIST, f), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const u = m[1].trim();
      if (!u.endsWith('.xml')) urls.add(u);
    }
  }
  return [...urls];
}

const urlList = explicit.length ? explicit : urlsFromSitemaps();
if (!urlList.length) {
  console.error('No URLs found to submit.');
  process.exit(1);
}
for (const u of urlList) {
  if (new URL(u).host !== HOST) {
    console.error(`Refusing to submit URL outside ${HOST}: ${u}`);
    process.exit(1);
  }
}

if (dryRun || !key) {
  console.log(`${dryRun ? 'Dry run' : 'INDEXNOW_KEY not set'}: would submit ${urlList.length} URL(s):`);
  for (const u of urlList) console.log('  ' + u);
  process.exit(0);
}

if (!existsSync(join(DIST, `${key}.txt`))) {
  console.error(`Key file dist/${key}.txt not found. Add public/${key}.txt and rebuild before submitting.`);
  process.exit(1);
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
});
console.log(`IndexNow responded ${res.status} ${res.statusText} for ${urlList.length} URL(s).`);
if (![200, 202].includes(res.status)) {
  console.error(await res.text());
  process.exit(1);
}
