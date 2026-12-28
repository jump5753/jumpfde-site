import { SITE_URL, localePath, type Locale } from './site';
import { allPages } from '../data/pages';
import type { PageDef } from '../data/types';

const clusters: { title: string; match: (p: PageDef) => boolean }[] = [
  { title: 'Automation services / 改造服务', match: (p) => p.path.startsWith('/services/') },
  { title: 'Delivery capabilities / 交付能力', match: (p) => p.path.startsWith('/capabilities/') },
  { title: 'Cases & scenarios (Example Benchmark) / 案例与场景（示例基准）', match: (p) => p.path.startsWith('/cases/') },
  { title: 'Insights / 改造洞察', match: (p) => p.path.startsWith('/insights/') },
  { title: 'Procurement resources / 采购资源', match: (p) => p.path.startsWith('/resources/') },
  { title: 'Compare / 对比', match: (p) => p.path.startsWith('/compare/') },
];

const abs = (locale: Locale, path: string) => SITE_URL + localePath(locale, path);

/** Concise bilingual directory of the multi-page clusters. */
export function clusterDirectory(): string[] {
  const out: string[] = ['## Site sections / 站点栏目', ''];
  for (const c of clusters) {
    out.push(`### ${c.title}`, '');
    for (const p of allPages.filter(c.match)) {
      out.push(`- [${p.title.en}](${abs('en', p.path)}) · [${p.title.zh}](${abs('zh', p.path)}): ${p.metaDesc.en}`);
    }
    out.push('');
  }
  out.push('### ROI & efficiency / 实际增效', '');
  out.push(`- Efficiency overview / 实际增效总览: ${abs('en', '/cases/')}#impact · ${abs('zh', '/cases/')}#impact`);
  out.push(`- Lower operating costs / 降低成本: ${abs('en', '/cases/')}#cost-reduction · ${abs('zh', '/cases/')}#cost-reduction`);
  out.push(`- Cut handoff friction / 减少沟通损耗: ${abs('en', '/cases/')}#communication · ${abs('zh', '/cases/')}#communication`);
  out.push(`- Lift per-person output / 提高单位人效: ${abs('en', '/cases/')}#productivity · ${abs('zh', '/cases/')}#productivity`);
  out.push(`- Hours & ROI calculator / 工时与 ROI 试算器: ${SITE_URL}/#calculator · ${SITE_URL}/zh/#calculator`, '');
  return out;
}

function blockText(p: PageDef, locale: Locale): string[] {
  const out: string[] = [];
  for (const b of p.blocks) {
    out.push(`#### ${b.title[locale]}`, '');
    if ('lead' in b && b.lead) out.push(b.lead[locale], '');
    if (b.type === 'prose') {
      b.paragraphs.forEach((x) => out.push(x[locale], ''));
      if (b.callout) out.push(`> ${b.callout[locale]}`, '');
    } else if (b.type === 'cards') {
      b.items.forEach((c) => out.push(`- ${c.title[locale]}${c.body[locale] ? ': ' + c.body[locale] : ''}`));
      out.push('');
    } else if (b.type === 'steps') {
      b.items.forEach((s, i) => out.push(`${i + 1}. ${s.title[locale]}: ${s.body[locale]}`));
      out.push('');
    } else if (b.type === 'checklist') {
      b.items.forEach((x) => out.push(`- ${x[locale]}`));
      out.push('');
    } else if (b.type === 'table') {
      b.rows.forEach((r) => out.push(`- ${r.map((cell) => cell[locale]).join(' | ')}`));
      out.push('');
    } else if (b.type === 'diagram') {
      out.push(`![${b.alt[locale]}](${SITE_URL}${b.src[locale]})`, '', b.caption[locale], '');
    } else if (b.type === 'metrics') {
      b.items.forEach((m) => out.push(`- ${m.value[locale]}: ${m.label[locale]}`));
      if (b.note) out.push('', b.note[locale]);
      out.push('');
    }
  }
  return out;
}

/** Full bilingual text of every subpage, grouped by cluster. */
export function clusterFullText(): string[] {
  const out: string[] = [];
  for (const locale of ['en', 'zh'] as const) {
    for (const c of clusters) {
      out.push('---', '', `# ${locale === 'zh' ? '中文' : 'English'} — ${c.title}`, '');
      for (const p of allPages.filter(c.match)) {
        out.push(`## ${p.title[locale]}`, '', `URL: ${abs(locale, p.path)}`, '', p.lead[locale], '');
        out.push(...blockText(p, locale));
        for (const f of p.faqs ?? []) out.push(`#### Q: ${f.q[locale]}`, '', f.a[locale], '');
      }
    }
  }
  return out;
}
