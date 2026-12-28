#!/usr/bin/env node
// JumpFDE GEO 清单打分，移植自 Belin Doc 的 scripts/geo-score.mjs（claude-seo 权重 25/20/15/20/20）。
// 只看原始 HTML（不跑 JS），用 OAI-SearchBot UA 抓取。
//
// 用法：
//   node scripts/geo-score.mjs <base> <outJson> [path ...]
//   node scripts/geo-score.mjs https://jumpfde.dev /tmp/geo.json / /zh/ /zh/services/
//   node scripts/geo-score.mjs dist /tmp/geo-dist.json / /zh/        # 直接读本地构建产物
//   不传 path 时，默认打 7 个关键中英文页面。
//
// 相对 Belin Doc 原脚本的适配（权重与判定逻辑不变）：
//   - 品牌词：Belin Doc → JumpFDE
//   - 答案块：原脚本认 Belin Doc 的 "Quick Answer" 样式；这里认 JumpFDE 的答案优先块
//     （class 含 geo-answer / answer-block，或正文前半部分出现「直接回答 / Quick answer / 简要回答」），
//     同时兼容原有的「定义」段与首页 geo-def-quote 定义引用。
//   - hreflang：Belin Doc 有 9 个语种，要求 ≥9；JumpFDE 是中英双语 + x-default，按 ≥3 计满分。
//   - 外链：排除 jumpfde.dev 自身。
//   - 「前 30% 正文带单位数字」补充了本站常用单位（周 / 天 / 小时 / 个 / 条 / 步 / weeks / days / hours / steps）。
import { writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const DEFAULT_PATHS = ["/", "/zh/", "/zh/services/", "/zh/services/foreign-trade/", "/zh/services/social/tiktok/", "/zh/insights/what-is-fde-ai-transformation/", "/zh/compare/"];
const [base, outFile, ...rest] = process.argv.slice(2);
if (!base || !outFile) {
  console.error("用法: node scripts/geo-score.mjs <base|dist> <outJson> [path ...]");
  process.exit(1);
}
const paths = rest.length ? rest : DEFAULT_PATHS;
const UA = "Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)";
const isDist = !/^https?:\/\//.test(base);

const strip = (s) =>
  s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const all = (h, re) => [...h.matchAll(re)].map((m) => m[1]);
const isQuestion = (t) => /[?？]\s*$/.test(t) || /^(how|what|why|can|is|are|does|do|which|when)\b/i.test(t) || /^(什么|如何|怎么|为什么|哪些|是否|能否|哪)/.test(t) || /(吗|么)$/.test(t);

async function load(path) {
  if (isDist) {
    const file = join(base, path.replace(/^\//, ""), "index.html");
    if (!existsSync(file)) return { status: 404, html: "", url: "https://jumpfde.dev" + path };
    return { status: 200, html: await readFile(file, "utf8"), url: "https://jumpfde.dev" + path };
  }
  const url = base.replace(/\/$/, "") + path;
  const res = await fetch(url, { headers: { "user-agent": UA, "cache-control": "no-cache" } });
  return { status: res.status, html: await res.text(), url };
}

async function score(path) {
  const { status, html, url } = await load(path);
  const ldRaw = all(html, /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g);
  const ld = ldRaw.flatMap((b) => { try { const j = JSON.parse(b); return Array.isArray(j) ? j : j["@graph"] ?? [j]; } catch { return []; } });
  const types = ld.map((x) => x["@type"]).flat();
  const body = html.replace(/[\s\S]*?<body[^>]*>/, "").replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
  const main = body.replace(/<header[\s\S]*?<\/header>/, "").replace(/<footer[\s\S]*?<\/footer>[\s\S]*$/, "");
  const text = strip(main);
  const h1 = all(main, /<h1[^>]*>([\s\S]*?)<\/h1>/g).map(strip);
  const h2 = all(main, /<h2[^>]*>([\s\S]*?)<\/h2>/g).map(strip);
  const h3 = all(main, /<h3[^>]*>([\s\S]*?)<\/h3>/g).map(strip);
  const faq = ld.find((x) => x["@type"] === "FAQPage");
  const faqAns = (faq?.mainEntity ?? []).map((q) => q.acceptedAnswer?.text ?? "");
  const app = ld.find((x) => ["SoftwareApplication", "WebApplication", "Product", "Service"].includes(x["@type"]));
  const webpage = ld.find((x) => ["WebPage", "AboutPage", "CollectionPage", "BlogPosting", "Article", "TechArticle"].includes(x["@type"]) && x.dateModified) ?? ld.find((x) => x["@type"] === "WebPage");
  const imgs = all(main, /<img[^>]*alt="([^"]*)"[^>]*>/g).filter((a) => a && !/icon|logo|avatar|gemini|gpt|claude|deepseek|flag/i.test(a) && a.length > 15);
  const headText = text.slice(0, Math.floor(text.length * 0.5));
  const answerBlock =
    /class="[^"]*(geo-answer|answer-block|geo-def-quote)[^"]*"/.test(main) ||
    /Quick Answer|直接回答|简要回答/i.test(headText) ||
    /<span class="eyebrow-pill[^"]*">(定义|Definition)<\/span>/.test(main);
  const first30 = text.slice(0, Math.floor(text.length * 0.3));
  const brand = (text.match(/JumpFDE/gi) || []).length;
  const ext = all(main, /<a[^>]*href="(https?:\/\/[^"]+)"/g).filter((u) => !/jumpfde\.dev/.test(u)).length;
  const uploadSSR = /drag (&amp;|&|and) drop|drop your|click to upload|choose .* file|upload your/i.test(text);

  const s = {};
  // 可引用性 25
  s.cite =
    (answerBlock ? 10 : 0) +
    (faqAns.length >= 5 ? 5 : faqAns.length >= 3 ? 3 : 0) +
    (faqAns.length ? Math.round((faqAns.filter((a) => /\d/.test(a)).length / faqAns.length) * 5) : 0) +
    ((first30.match(/\d[\d,.]*\s?(%|MB|pages?|languages?|files?|minutes?|images?|\+|weeks?|days?|hours?|steps?|周|天|小时|分钟|个|条|步|项)/gi) || []).length >= 2 ? 5 : 0);
  // 结构 20
  const heads = [...h2, ...h3];
  s.struct =
    (h1.length === 1 ? 3 : 0) +
    (h2.length >= 4 ? 4 : h2.length >= 2 ? 2 : 0) +
    Math.min(5, Math.round((heads.filter(isQuestion).length / Math.max(heads.length, 1)) * 10)) +
    ((main.match(/<(ul|ol)[\s>]/g) || []).length >= 3 ? 3 : 0) +
    (/<table[\s>]/.test(main) ? 2 : 0) +
    (types.includes("HowTo") ? 3 : 0);
  // 多模态 15
  s.media = (imgs.length >= 2 ? 8 : imgs.length === 1 ? 4 : 0) + (/<video|youtube\.com\/embed|<iframe/.test(main) ? 4 : 0) + (uploadSSR ? 3 : 0);
  // 权威 / 实体 20
  s.auth =
    (brand >= 3 ? 5 : brand >= 1 ? 2 : 0) +
    (webpage?.dateModified ? 4 : 0) +
    (/(updated|last updated|更新于|更新日期)/i.test(text) ? 3 : 0) +
    (app && (app.provider || app.publisher || app.brand || app.author) ? 3 : 0) +
    (types.includes("Organization") || ld.some((x) => x.publisher) ? 2 : 0) +
    (ext >= 2 ? 3 : ext === 1 ? 1 : 0);
  // 技术 20
  const canon = all(html, /<link rel="canonical" href="([^"]+)"/g)[0];
  s.tech =
    (status === 200 ? 5 : 0) + 3 +
    (/<meta name="robots" content="index/.test(html) ? 3 : 0) +
    (canon === url || canon === url.replace(/\/$/, "") ? 3 : 0) +
    (text.length >= 3000 ? 3 : text.length >= 1500 ? 1 : 0) +
    ((html.match(/hreflang="/gi) || []).length >= 3 ? 3 : 0);
  const total = s.cite + s.struct + s.media + s.auth + s.tech;
  return {
    path, status, total, ...s,
    facts: { answerBlock, faq: faqAns.length, faqWithNum: faqAns.filter((a) => /\d/.test(a)).length, h1: h1.length, h2: h2.length, qHeads: heads.filter(isQuestion).length, imgs: imgs.length, brand, dateModified: !!webpage?.dateModified, visibleUpdated: /(updated|last updated|更新于|更新日期)/i.test(text), appProvider: !!(app && (app.provider || app.publisher || app.brand || app.author)), ext, chars: text.length, types: [...new Set(types)].join("/") },
  };
}

const out = [];
for (const p of paths) {
  try { out.push(await score(p)); } catch (e) { out.push({ path: p, error: e.message }); }
}
await writeFile(outFile, JSON.stringify(out, null, 2));
for (const r of out.sort((a, b) => (a.total ?? 0) - (b.total ?? 0)))
  console.log(r.error ? `${r.path} ERROR ${r.error}` : `${String(r.total).padStart(3)} | 引${String(r.cite).padStart(2)} 构${String(r.struct).padStart(2)} 媒${String(r.media).padStart(2)} 权${String(r.auth).padStart(2)} 技${String(r.tech).padStart(2)} | ${r.path} | 答案块${r.facts.answerBlock ? "✓" : "✗"} FAQ${r.facts.faq}(含数字${r.facts.faqWithNum}) h1=${r.facts.h1} 问句标题${r.facts.qHeads} 图${r.facts.imgs} 品牌${r.facts.brand} 日期${r.facts.dateModified ? "✓" : "✗"} 可见更新${r.facts.visibleUpdated ? "✓" : "✗"} 外链${r.facts.ext} ${r.facts.chars}字`);
const ok = out.filter((r) => !r.error);
if (ok.length) console.log(`平均 ${(ok.reduce((a, r) => a + r.total, 0) / ok.length).toFixed(1)}（${ok.length} 页）`);
