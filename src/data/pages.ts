import type { L, PageDef, Rel } from './types';
import { servicePages, serviceEntries } from './services';
import { casesHub, casePages } from './cases';
import { insightsHub, insightPages, insightList } from './insights';
import { capabilitiesPage, resourcesHub, resourcePages, compareHub, comparePages } from './decision';
import { industrialServicePages, industrialCasePages, industrialCaseCards, generalAiCompare, industrialDiagrams, publicFaqs, domains, cadence } from './industrial';
import type { Block, QA } from './types';

export { serviceEntries, insightList };

const l = (en: string, zh: string): L => ({ en, zh });

const rawPages: PageDef[] = [
  ...servicePages,
  ...industrialServicePages,
  capabilitiesPage,
  casesHub,
  ...casePages,
  ...industrialCasePages,
  insightsHub,
  ...insightPages,
  resourcesHub,
  ...resourcePages,
  compareHub,
  ...comparePages,
  generalAiCompare,
];

// ---------------- Manufacturing / industrial-trade expansion & GEO enrichment ----------------
const { domainsDiagram, cadenceDiagram, reviewDiagram } = industrialDiagrams;

function insertAfterFirstProse(blocks: Block[], extra: Block[]): Block[] {
  const i = blocks.findIndex((b) => b.type === 'prose');
  const at = i === -1 ? 0 : i + 1;
  return [...blocks.slice(0, at), ...extra, ...blocks.slice(at)];
}

const insightDiagram: Record<string, Block> = {
  '/insights/what-is-fde-ai-transformation/': reviewDiagram,
  '/insights/human-in-the-loop-review/': reviewDiagram,
  '/insights/acceptance-criteria-for-ai-delivery/': cadenceDiagram,
  '/insights/export-inquiry-automation/': reviewDiagram,
  '/insights/internal-ai-governance/': reviewDiagram,
  '/insights/roi-hours-estimation/': cadenceDiagram,
  '/insights/cross-border-listing-workflow/': reviewDiagram,
  '/insights/social-automation-boundaries/': reviewDiagram,
  '/insights/geo-for-b2b-websites/': cadenceDiagram,
};

const caseDiagramBySlug: Record<string, Block> = {
  '/cases/export-inquiry-crm-handoff/': reviewDiagram,
  '/cases/cross-border-sku-listing/': reviewDiagram,
  '/cases/agency-multi-client-reporting/': cadenceDiagram,
  '/cases/social-comment-lead-triage/': reviewDiagram,
  '/cases/b2b-rfq-brief/': reviewDiagram,
  '/cases/internal-knowledge-assistant/': reviewDiagram,
};

const howtoCadence = {
  name: l('How to start an AI workflow pilot with JumpFDE', '如何与 JumpFDE 启动 AI 工作流试点'),
  description: l('Four steps: 3–5 days of process diagnosis, 1–2 weeks for a real-sample demo, 3–6 weeks for light go-live and acceptance, then extension by business domain.', '四个步骤：3–5 天流程诊断，1–2 周真样本 Demo，3–6 周轻装上线与验收，然后按业务域扩展。'),
  steps: cadence,
};

function enrich(p: PageDef): PageDef {
  const page: PageDef = { ...p, blocks: [...p.blocks], faqs: p.faqs ? [...p.faqs] : undefined };
  const path = page.path;
  const hasDiagram = () => page.blocks.some((b) => b.type === 'diagram');

  if (path === '/services/') {
    page.metaDesc = l(
      'JumpFDE automation services by audience, business type and social platform: exporters, cross-border e-commerce, agencies, manufacturing and industrial-trade companies, AI digital employees across 10 business domains, B2B, B2C, seven social platforms and internal AI.',
      'JumpFDE 改造服务按受众、业务类型和社媒平台划分：外贸公司、跨境电商、代运营、制造与工贸企业、覆盖 10 大业务域的 AI 数字化员工、B2B、B2C、七大社媒平台和公司内部 AI 协作。',
    );
    const link = (x: PageDef): import('./types').Card => ({ title: x.title, body: x.lead, href: x.path, footer: l('View service ↗', '查看服务 ↗') });
    const mt = industrialServicePages.find((x) => x.path === '/services/manufacturing-trade/')!;
    const de = industrialServicePages.find((x) => x.path === '/services/digital-employees/')!;
    const wfs = industrialServicePages.filter((x) => !['/services/manufacturing-trade/', '/services/digital-employees/'].includes(x.path));
    const idx = page.blocks.findIndex((b) => b.type === 'cards' && b.eyebrow?.en === 'Audiences');
    if (idx !== -1) {
      const aud = page.blocks[idx];
      if (aud.type === 'cards') page.blocks[idx] = { ...aud, cols: 4, items: [...aud.items, { title: mt.title, body: mt.lead, href: mt.path, footer: l('View service ↗', '查看服务 ↗') }] };
    }
    const gen = page.blocks.findIndex((b) => b.type === 'cards' && b.eyebrow?.en === 'General services');
    const industrialBlocks: Block[] = [
      domainsDiagram,
      { type: 'cards', eyebrow: l('Manufacturing & industrial trade', '制造与工贸'), title: l('AI digital employees and industrial workflows', 'AI 数字化员工与工贸工作流'), lead: l('For factories and industrial-trade companies: start with one domain, prove it on redacted real samples, then extend.', '面向工厂与工贸企业：先从一个业务域开始，用脱敏真实样本验证，再逐步扩展。'), cols: 3, items: [de, ...wfs].map(link) },
    ];
    page.blocks.splice(gen === -1 ? page.blocks.length : gen, 0, ...industrialBlocks);
    const prose = page.blocks.find((b) => b.type === 'prose');
    if (prose && prose.type === 'prose') {
      prose.paragraphs = [...prose.paragraphs, l(
        'JumpFDE also builds AI digital employees for manufacturing and industrial-trade companies across 10 business domains: quoting and drawing review, procurement coordination, warehousing and inventory, order tracking, engineering documents and drawing aid, sales and multilingual support, manufacturing and e-commerce coordination, overseas site SEO/GEO, export documents and compliance, and internal management collaboration.',
        'JumpFDE 还为制造与工贸企业搭建 AI 数字化员工，覆盖 10 大业务域：报价审图、采购协同、仓储库存、订单跟单、工程资料与绘图辅助、商务与多语客服、制造与电商协同、海外独立站 SEO/GEO、出口单证与合规、内部管理协作。',
      )];
    }
  }

  if (path === '/cases/') {
    const idx = page.blocks.findIndex((b) => b.type === 'cards');
    if (idx !== -1) {
      const b = page.blocks[idx];
      if (b.type === 'cards') page.blocks[idx] = { ...b, items: [...b.items, ...industrialCaseCards] };
    }
    page.chips = [l('Example Benchmark', '示例基准'), l('10 scenarios', '10 个场景'), l('Efficiency overview', '实际增效总览')];
    page.metaDesc = l('Example Benchmark scenarios for export inquiries, SKU listings, agency reporting, social leads, B2B RFQs, internal knowledge, quoting and drawing review, procurement and warehousing, order tracking and export documents, and manufacturing and e-commerce coordination.', '外贸询盘、SKU 上架、代运营报表、社媒线索、B2B 询价、内部知识、报价与审图、采购与仓储、跟单与出口单证、制造与电商协同的示例基准场景。');
    page.blocks = insertAfterFirstProse(page.blocks, [domainsDiagram]);
  }

  if (path === '/compare/') {
    const idx = page.blocks.findIndex((b) => b.type === 'cards' && b.items.some((c) => c.href?.startsWith('/compare/')));
    if (idx !== -1) {
      const b = page.blocks[idx];
      if (b.type === 'cards') page.blocks[idx] = { ...b, cols: 4, items: [...b.items, { title: generalAiCompare.title, body: generalAiCompare.lead, href: generalAiCompare.path, footer: l('Read comparison ↗', '阅读对比 ↗') }] };
    }
    page.blocks = insertAfterFirstProse(page.blocks, [cadenceDiagram, industrialDiagrams.domainsDiagram && {
      type: 'diagram',
      eyebrow: l('Workflow Diagram', '流程示意图'),
      title: l('General AI chat, desktop assistants and custom workflows', '通用 AI 聊天、桌面助手与定制工作流'),
      src: { en: '/diagrams/general-ai-vs-workflow-en.svg', zh: '/diagrams/general-ai-vs-workflow-zh.svg' },
      alt: l('Workflow diagram comparing general AI chat, desktop assistants and JumpFDE custom enterprise workflows', '通用 AI 聊天、桌面助手与 JumpFDE 企业级定制工作流对比流程示意图'),
      caption: l('Workflow Diagram: general AI tools suit personal tasks; custom enterprise workflows handle processes inside business systems.', '流程示意图：通用 AI 工具适合个人任务；企业级定制工作流负责业务系统里的流程。'),
      width: 1200, height: 600,
    }]);
  }

  if (path.startsWith('/compare/vs-') && path !== '/compare/vs-general-ai/' && !hasDiagram()) {
    page.blocks = [...page.blocks, cadenceDiagram];
    page.blocks = insertAfterFirstProse(page.blocks, [reviewDiagram]);
  }
  if (path === '/capabilities/') {
    page.blocks = insertAfterFirstProse(page.blocks, [cadenceDiagram, reviewDiagram]);
    page.howto = howtoCadence;
  }
  if (path === '/resources/acceptance-handoff/') {
    page.blocks = insertAfterFirstProse(page.blocks, [cadenceDiagram]);
    page.howto = howtoCadence;
  }
  if (path === '/insights/') page.blocks = [...page.blocks, reviewDiagram];
  if (insightDiagram[path]) {
    const blocks = [...page.blocks];
    blocks.splice(Math.min(2, blocks.length), 0, insightDiagram[path]);
    const second = insightDiagram[path] === cadenceDiagram ? reviewDiagram : cadenceDiagram;
    blocks.splice(Math.max(blocks.length - 1, 1), 0, second);
    page.blocks = blocks;
    if (path === '/insights/acceptance-criteria-for-ai-delivery/') page.howto = howtoCadence;
  }
  if (caseDiagramBySlug[path]) page.blocks = insertAfterFirstProse(page.blocks, [caseDiagramBySlug[path], caseDiagramBySlug[path] === cadenceDiagram ? reviewDiagram : cadenceDiagram]);
  if (path.startsWith('/cases/') && path !== '/cases/' && industrialCasePages.some((x) => x.path === path)) page.blocks = [...page.blocks, cadenceDiagram];
  if (path === '/cases/') page.blocks = [...page.blocks, cadenceDiagram];
  if (path === '/services/') page.blocks = [...page.blocks, cadenceDiagram];
  if (path === '/compare/vs-general-ai/') page.blocks = [...page.blocks, cadenceDiagram];
  if (path.startsWith('/services/') && path !== '/services/' && !hasDiagram()) {
    page.blocks = insertAfterFirstProse(page.blocks, [reviewDiagram]);
    page.blocks = [...page.blocks, cadenceDiagram];
  }
  if (path.startsWith('/resources/') && path !== '/resources/acceptance-handoff/' && !hasDiagram()) page.blocks = insertAfterFirstProse(page.blocks, [path === '/resources/' ? cadenceDiagram : reviewDiagram, path === '/resources/' ? reviewDiagram : cadenceDiagram]);

  if (path.startsWith('/cases/') && path !== '/cases/') {
    const i = page.blocks.findIndex((b) => b.type === 'prose');
    const b = page.blocks[i];
    if (b && b.type === 'prose' && !b.paragraphs.some((x) => /JumpFDE/.test(x.en))) {
      page.blocks[i] = { ...b, paragraphs: [...b.paragraphs, l('JumpFDE uses scenarios like this to agree scope, review points and acceptance checks with your team before a pilot starts.', 'JumpFDE 会用这类场景在试点开始前，与你的团队一起确认范围、复核节点和验收检查项。')] };
    }
  }

  // FAQs: make sure key pages carry at least 4 public-safe FAQs with timeline numbers.
  const key = path === '/compare/' || path.startsWith('/compare/') || path.startsWith('/insights/') || path.startsWith('/cases/') || path.startsWith('/services/') || path.startsWith('/resources/') || path === '/capabilities/';
  if (key) {
    const faqs: QA[] = page.faqs ? [...page.faqs] : [];
    for (const f of publicFaqs) {
      if (faqs.length >= 4) break;
      if (!faqs.some((x) => x.q.en === f.q.en)) faqs.push(f);
    }
    page.faqs = faqs;
  }
  return page;
}

export const allPages: PageDef[] = rawPages.map(enrich);
void domains;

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
