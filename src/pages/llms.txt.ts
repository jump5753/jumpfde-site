import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL, CONTACT } from '../lib/site';
import { t } from '../lib/i18n';

async function load() {
  const all = await getCollection('workflows');
  const en = all.filter((w) => w.data.locale === 'en').sort((a, b) => a.data.order - b.data.order);
  const zh = all.filter((w) => w.data.locale === 'zh').sort((a, b) => a.data.order - b.data.order);
  return { en, zh };
}

export const GET: APIRoute = async () => {
  const { en, zh } = await load();
  const e = t('en');
  const z = t('zh');
  const lines: string[] = [];
  lines.push('# JumpFDE', '');
  lines.push('> JumpFDE is an independent forward-deployed engineering (FDE) practice. It designs, builds, and hands over AI workflow automation for export, cross-border commerce, and operations teams, with human review built in and full documentation at handover. The site is bilingual: English at / and Simplified Chinese at /zh/.', '');
  lines.push('> JumpFDE 是独立的前沿部署工程（FDE）实践，为外贸、跨境电商和运营团队设计、搭建并交接 AI 工作流自动化，默认保留人工复核，交接时提供完整文档。', '');
  lines.push('## Key pages', '');
  lines.push(`- [Home (English)](${SITE_URL}/): ${e.meta.homeDesc}`);
  lines.push(`- [首页（中文）](${SITE_URL}/zh/): ${z.meta.homeDesc}`);
  lines.push(`- [Workflow catalog (English)](${SITE_URL}/workflows/): ${e.meta.catalogDesc}`);
  lines.push(`- [工作流目录（中文）](${SITE_URL}/zh/workflows/): ${z.meta.catalogDesc}`, '');
  lines.push('## Workflow blueprints (English)', '');
  for (const w of en) lines.push(`- [${w.data.title}](${SITE_URL}/workflows/${w.data.slug}/): ${w.data.summary}`);
  lines.push('', '## 工作流蓝图（中文）', '');
  for (const w of zh) lines.push(`- [${w.data.title}](${SITE_URL}/zh/workflows/${w.data.slug}/): ${w.data.summary}`);
  lines.push('', '## Services', '');
  lines.push('- Workflow mapping and pilot selection for export inquiry handling, SKU listing preparation, and SEO/GEO content publishing');
  lines.push('- Custom AI workflow engineering with CRM, ERP, CMS, spreadsheet, and mailbox integrations');
  lines.push('- Human-in-the-loop review design and exception queues');
  lines.push('- Handover: runbooks, review rules, and ownership under the client\'s accounts');
  lines.push('- SEO and GEO foundations: structured data, sitemaps, hreflang, llms.txt', '');
  lines.push('## Contact', '');
  lines.push(`- Email: ${CONTACT.email}`);
  lines.push(`- GitHub: ${CONTACT.github}`);
  lines.push(`- X: ${CONTACT.x}`, '');
  lines.push('## Optional', '');
  lines.push(`- [Full knowledge base](${SITE_URL}/llms-full.txt): all workflow details, delivery process, and FAQ in English and Chinese`);
  lines.push(`- [Sitemap](${SITE_URL}/sitemap-index.xml)`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
