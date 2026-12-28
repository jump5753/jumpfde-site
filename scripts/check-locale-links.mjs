#!/usr/bin/env node
// Build-time SEO / locale verification for dist/.
// Checks: EN/ZH route pairs, hreflang pairs, canonical tags, html lang, JSON-LD validity,
// and broken internal links (href/src).
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, posix } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://jumpfde.dev';
const errors = [];
const warnings = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

if (!existsSync(DIST)) {
  console.error('dist/ not found. Run the build first.');
  process.exit(1);
}

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));

function routeOf(file) {
  let r = '/' + relative(DIST, file).split('\\').join('/');
  if (r.endsWith('/index.html')) r = r.slice(0, -'index.html'.length);
  return r;
}
function fileForRoute(route) {
  const clean = route.split('#')[0].split('?')[0];
  const candidates = [];
  if (clean.endsWith('/')) candidates.push(join(DIST, clean, 'index.html'));
  else {
    candidates.push(join(DIST, clean));
    candidates.push(join(DIST, clean, 'index.html'));
    candidates.push(join(DIST, clean + '.html'));
  }
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
}

const routes = new Map(htmlFiles.map((f) => [routeOf(f), f]));
const pages = [...routes.keys()].filter((r) => r !== '/404.html');

const attr = (tag, name) => {
  const m = tag.match(new RegExp(name + '\\s*=\\s*["\']([^"\']*)["\']', 'i'));
  return m ? m[1] : null;
};

let linkCount = 0;
for (const route of pages) {
  const html = readFileSync(routes.get(route), 'utf8');
  const isZh = route === '/zh/' || route.startsWith('/zh/');
  const neutral = isZh ? route.replace(/^\/zh/, '') || '/' : route;
  const enRoute = neutral;
  const zhRoute = neutral === '/' ? '/zh/' : '/zh' + neutral;

  // html lang
  const lang = attr(html.match(/<html[^>]*>/i)?.[0] ?? '', 'lang');
  const expectLang = isZh ? 'zh-Hans' : 'en';
  if (lang !== expectLang) errors.push(`${route}: <html lang="${lang}"> expected "${expectLang}"`);

  // route pairs
  if (!routes.has(enRoute)) errors.push(`${route}: missing EN counterpart ${enRoute}`);
  if (!routes.has(zhRoute)) errors.push(`${route}: missing ZH counterpart ${zhRoute}`);

  // canonical
  const canonTag = (html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i) || [])[0];
  const canon = canonTag ? attr(canonTag, 'href') : null;
  if (!canon) errors.push(`${route}: missing canonical`);
  else if (canon !== SITE + route) errors.push(`${route}: canonical ${canon} != ${SITE + route}`);

  // hreflang
  const alts = {};
  for (const tag of html.match(/<link[^>]+rel=["']alternate["'][^>]*>/gi) || []) {
    const hl = attr(tag, 'hreflang');
    if (hl) alts[hl] = attr(tag, 'href');
  }
  const expected = { en: SITE + enRoute, 'zh-Hans': SITE + zhRoute, 'x-default': SITE + enRoute };
  for (const [k, v] of Object.entries(expected)) {
    if (!alts[k]) errors.push(`${route}: missing hreflang="${k}"`);
    else if (alts[k] !== v) errors.push(`${route}: hreflang="${k}" -> ${alts[k]} expected ${v}`);
  }

  // title / description
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${route}: missing <title>`);
  if (!/<meta[^>]+name=["']description["'][^>]+content=["'][^"']+["']/i.test(html)) errors.push(`${route}: missing meta description`);

  // JSON-LD
  const lds = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (lds.length === 0) errors.push(`${route}: no JSON-LD`);
  for (const m of lds) {
    try {
      const data = JSON.parse(m[1]);
      const types = (data['@graph'] ?? [data]).map((n) => n['@type']);
      if (route === '/' || route === '/zh/') {
        for (const need of ['Organization', 'Person', 'Service', 'FAQPage']) {
          if (!types.includes(need)) errors.push(`${route}: JSON-LD missing ${need}`);
        }
      }
      if (/\/workflows\/[^/]+\/$/.test(route)) {
        for (const need of ['SoftwareApplication', 'BreadcrumbList']) {
          if (!types.includes(need)) errors.push(`${route}: JSON-LD missing ${need}`);
        }
      }
    } catch (e) {
      errors.push(`${route}: invalid JSON-LD (${e.message})`);
    }
  }

  // internal links
  for (const m of html.matchAll(/\s(?:href|src)=["']([^"']+)["']/gi)) {
    const href = m[1];
    if (/^(https?:)?\/\//i.test(href) || /^(mailto:|tel:|data:|javascript:)/i.test(href)) continue;
    linkCount++;
    if (href.startsWith('#')) {
      if (href.length > 1 && !html.includes(`id="${href.slice(1)}"`)) errors.push(`${route}: broken anchor ${href}`);
      continue;
    }
    const resolved = href.startsWith('/') ? href : '/' + posix.normalize(posix.join(route, href));
    const [pathOnly, hash] = resolved.split('#');
    const target = fileForRoute(pathOnly);
    if (!target) {
      errors.push(`${route}: broken internal link ${href}`);
      continue;
    }
    if (hash && target.endsWith('.html')) {
      const th = readFileSync(target, 'utf8');
      if (!th.includes(`id="${hash}"`)) errors.push(`${route}: link ${href} points to missing anchor #${hash}`);
    }
  }
}

// Required GEO / SEO endpoints
for (const f of ['llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap-index.xml', 'og-en.png', 'og-zh.png']) {
  if (!existsSync(join(DIST, f))) errors.push(`missing /${f}`);
}
if (existsSync(join(DIST, 'robots.txt'))) {
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  if (!robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`)) errors.push('robots.txt: sitemap URL missing');
  for (const bot of ['Googlebot', 'OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'ClaudeBot']) {
    if (!robots.includes(`User-agent: ${bot}`)) errors.push(`robots.txt: ${bot} not listed`);
  }
}

// Forbidden content guard
for (const route of pages) {
  const html = readFileSync(routes.get(route), 'utf8');
  if (/zhang452064326/.test(html)) errors.push(`${route}: references non-public GitHub account zhang452064326`);
  if (/meridian/i.test(html)) warnings.push(`${route}: mentions "Meridian"`);
}

console.log(`Checked ${pages.length} pages, ${linkCount} internal links.`);
for (const w of warnings) console.warn('WARN  ' + w);
if (errors.length) {
  for (const e of errors) console.error('ERROR ' + e);
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log('OK: locale pairs, hreflang, canonical, JSON-LD, internal links and GEO endpoints all valid.');
