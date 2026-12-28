#!/usr/bin/env node
/**
 * IndexNow 推送（移植自 Belin Doc scripts/indexnow-submit.mjs），用于 https://jumpfde.dev。
 * 发版上线后，把 URL 主动推给 Bing / Yandex 等支持 IndexNow 的搜索引擎
 * （ChatGPT Search 的索引也依赖 Bing），不用等它们按自己的节奏回来重新抓取。
 *
 * 用法（必须在生产发版完成之后跑，默认读线上 sitemap）：
 *   node scripts/indexnow-submit.mjs                 # 推送 lastmod 在最近 3 天内的 URL
 *   node scripts/indexnow-submit.mjs --since 2026-12-28
 *   node scripts/indexnow-submit.mjs --url https://jumpfde.dev/zh/ [--url ...]
 *   node scripts/indexnow-submit.mjs --all           # 全量推送（首次接入时用）
 *   node scripts/indexnow-submit.mjs --local         # 改读本地 dist/sitemap-*.xml
 *   任意组合加 --dry-run：只打印将要推送的 URL，不发请求
 *
 * key 文件 public/<KEY>.txt 必须先随发版上线；脚本推送前会校验它在线上可访问且内容一致。
 * key 本身是公开的（IndexNow 靠「能在站点根目录放这个文件」证明站点所有权），不是密钥。
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://jumpfde.dev';
const HOST = 'jumpfde.dev';
const KEY = '8cf88d3dd82d47159ff9abbc00058a48';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const DIST = new URL('../dist/', import.meta.url).pathname;
// Bing 建议小批提交；协议上限 10,000，这里主动取小批
const BATCH = 10;
const DEFAULT_DAYS = 3;

function parseArgs(argv) {
  const opts = { since: null, urls: [], all: false, dryRun: false, local: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--since') opts.since = argv[++i];
    else if (a === '--url') opts.urls.push(argv[++i]);
    else if (a === '--all') opts.all = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--local') opts.local = true;
    else throw new Error(`未知参数: ${a}`);
  }
  return opts;
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'cache-control': 'no-cache' } });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.text();
}

function parseUrlset(xml, entries) {
  for (const block of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = block[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim();
    if (loc && !loc.endsWith('.xml')) entries.set(loc, lastmod ? new Date(lastmod) : null);
  }
}

async function readLiveSitemaps() {
  const entries = new Map();
  const index = await fetchText(`${SITE}/sitemap-index.xml`);
  const children = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  for (const child of children) parseUrlset(await fetchText(child), entries);
  return [...entries].map(([loc, lastmod]) => ({ loc, lastmod }));
}

function readLocalSitemaps() {
  if (!existsSync(DIST)) throw new Error('dist/ not found. Run the build first.');
  const entries = new Map();
  for (const f of readdirSync(DIST).filter((n) => /^sitemap-\d+\.xml$/.test(n))) {
    parseUrlset(readFileSync(join(DIST, f), 'utf8'), entries);
  }
  return [...entries].map(([loc, lastmod]) => ({ loc, lastmod }));
}

async function verifyKeyFile() {
  const body = (await fetchText(KEY_LOCATION)).trim();
  if (body !== KEY) throw new Error(`线上 key 文件内容不符：${KEY_LOCATION}`);
}

async function submit(urlList) {
  for (let i = 0; i < urlList.length; i += BATCH) {
    const chunk = urlList.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: chunk }),
    });
    // 200 = 已接收；202 = 已接收、key 校验待完成
    const text = await res.text();
    console.log(`[indexnow] ${chunk.length} 条 -> HTTP ${res.status}${text ? ` ${text}` : ''}`);
    if (res.status !== 200 && res.status !== 202) process.exitCode = 1;
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  let urlList;
  if (opts.urls.length) {
    urlList = opts.urls;
  } else {
    const entries = opts.local ? readLocalSitemaps() : await readLiveSitemaps();
    if (opts.all) {
      urlList = entries.map((e) => e.loc);
    } else {
      const since = opts.since ? new Date(opts.since) : new Date(Date.now() - DEFAULT_DAYS * 864e5);
      if (Number.isNaN(since.getTime())) throw new Error(`--since 无法解析: ${opts.since}`);
      urlList = entries.filter((e) => e.lastmod && e.lastmod >= since).map((e) => e.loc);
      console.log(`[indexnow] sitemap 共 ${entries.length} 条，lastmod >= ${since.toISOString().slice(0, 10)} 的 ${urlList.length} 条`);
    }
  }

  const foreign = urlList.filter((u) => new URL(u).host !== HOST);
  if (foreign.length) throw new Error(`包含非本站 URL: ${foreign.join(', ')}`);
  if (!urlList.length) {
    console.log('[indexnow] 没有需要推送的 URL');
    return;
  }
  if (opts.dryRun) {
    for (const u of urlList) console.log(u);
    console.log(`[indexnow] dry-run：共 ${urlList.length} 条，未发送`);
    return;
  }
  await verifyKeyFile();
  console.log(`[indexnow] key 文件已校验，开始推送 ${urlList.length} 条`);
  await submit(urlList);
}

main().catch((e) => {
  console.error(`[indexnow] ${e.message}`);
  process.exit(1);
});
