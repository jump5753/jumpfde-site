import type { L, PageDef, Rel } from './types';
import { servicePages, serviceEntries } from './services';
import { casesHub, casePages } from './cases';
import { insightsHub, insightPages, insightList } from './insights';
import { capabilitiesPage, resourcesHub, resourcePages, compareHub, comparePages } from './decision';

export { serviceEntries, insightList };

const l = (en: string, zh: string): L => ({ en, zh });

export const allPages: PageDef[] = [
  ...servicePages,
  capabilitiesPage,
  casesHub,
  ...casePages,
  insightsHub,
  ...insightPages,
  resourcesHub,
  ...resourcePages,
  compareHub,
  ...comparePages,
];

const staticIndex: Record<string, { title: L; desc: L }> = {
  '/': { title: l('JumpFDE home', 'JumpFDE 首页'), desc: l('Enterprise FDE AI transformation and automation services.', '企业 FDE AI 改造与自动化服务。') },
  '/workflows/': { title: l('Workflow blueprints', '工作流蓝图目录'), desc: l('Starter blueprints for inquiry handoff, SKU listings and SEO & GEO growth.', '询盘交接、SKU 上架和 SEO 与 GEO 增长的示范蓝图。') },
  '/workflows/inquiry-crm-handoff/': { title: l('Inquiry to CRM handoff blueprint', '询盘到 CRM 交接蓝图'), desc: l('Workflow blueprint for inquiry triage and CRM handoff.', '询盘分拣与 CRM 交接的工作流蓝图。') },
  '/workflows/multilingual-sku-listing/': { title: l('Multilingual SKU listing blueprint', '多语言 SKU 上架蓝图'), desc: l('Workflow blueprint for preparing SKU listings.', '准备 SKU 上架内容的工作流蓝图。') },
  '/workflows/seo-geo-growth-pipeline/': { title: l('SEO & GEO growth pipeline blueprint', 'SEO 与 GEO 增长流水线蓝图'), desc: l('Workflow blueprint for search and AI visibility content.', '面向搜索与 AI 可见度内容的工作流蓝图。') },
};

const index = new Map<string, { title: L; desc: L }>(Object.entries(staticIndex));
for (const p of allPages) index.set(p.path, { title: p.title, desc: p.lead });
for (const s of serviceEntries) {
  const cur = index.get(s.path);
  if (cur) index.set(s.path, { title: s.name, desc: s.card });
}

function splitHash(href: string): [string, string] {
  const i = href.indexOf('#');
  return i === -1 ? [href, ''] : [href.slice(0, i), href.slice(i)];
}

const anchorNames: Record<string, L> = {
  '#impact': l('Efficiency overview', '实际增效总览'),
  '#calculator': l('Hours & ROI calculator', '工时与 ROI 试算器'),
};

/** Fill related-link titles/descriptions from the page index and drop self links. */
export function resolveRelated(page: PageDef): Rel[] {
  const out: Rel[] = [];
  for (const r of page.related ?? []) {
    const [base, hash] = splitHash(r.href);
    if (base === page.path && !hash) continue;
    const info = index.get(base);
    if (!info) throw new Error(`Unknown related link ${r.href} on ${page.path}`);
    const anchor = anchorNames[hash];
    out.push({ title: anchor ?? info.title, desc: info.desc, href: r.href });
  }
  return out;
}

export function pageByPath(path: string): PageDef {
  const p = allPages.find((x) => x.path === path);
  if (!p) throw new Error('No page for ' + path);
  return p;
}

export function pagesUnder(prefix: string): PageDef[] {
  return allPages.filter((p) => p.path.startsWith(prefix));
}
