import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL, CONTACT } from '../lib/site';
import { t } from '../lib/i18n';
import { clusterDirectory } from '../lib/llms-clusters';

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
  lines.push('# JumpFDE — Enterprise FDE AI Transformation & Automation / 企业 FDE AI 改造与自动化服务', '');
  lines.push('> JumpFDE is an independent forward-deployed engineering (FDE AI) practice led by junbaby. It provides AI consulting and forward-deployed delivery for export, cross-border e-commerce, and agency operations teams, connecting lead gen, CRM, warehousing, and product-testing workflows with human-in-the-loop review and full ownership handover. Bilingual site: English at / and Simplified Chinese at /zh/.', '');
  lines.push('> JumpFDE 是由 junbaby 主导的独立企业 FDE AI 改造与自动化服务实践，为外贸、跨境电商与代运营团队提供 AI 咨询与落地交付，连接获客、CRM、仓储和测品工作流，默认保留人工复核与完整源码文档交接。', '');
  lines.push('## Canonical pages', '');
  lines.push(`- [Home (English) — ${e.meta.homeTitle}](${SITE_URL}/): ${e.meta.homeDesc}`);
  lines.push(`- [首页（中文）— ${z.meta.homeTitle}](${SITE_URL}/zh/): ${z.meta.homeDesc}`);
  lines.push(`- [Workflow catalog (English)](${SITE_URL}/workflows/): ${e.meta.catalogDesc}`);
  lines.push(`- [工作流目录（中文）](${SITE_URL}/zh/workflows/): ${z.meta.catalogDesc}`, '');
  lines.push('## Homepage structure (01–07)', '');
  lines.push(`- 01 Core Workflows / 核心工作流: ${SITE_URL}/#workflows | ${SITE_URL}/zh/#workflows`);
  lines.push(`- 02 Scenario Benchmarks & Weekly ROI Calculator / 场景样例与工时试算: ${SITE_URL}/#benchmarks | ${SITE_URL}/zh/#benchmarks`);
  lines.push(`- 03 Service Tracks & Human-in-the-Loop Handoff Boundary / 更多服务与交接边界: ${SITE_URL}/#services | ${SITE_URL}/zh/#services`);
  lines.push(`- 04 Enterprise Workbenches / 企业工作台演示: ${SITE_URL}/#workbenches | ${SITE_URL}/zh/#workbenches`);
  lines.push(`- 05 5-Stage Business Chain & About JumpFDE / 业务链路五环节与关于: ${SITE_URL}/#chain-about | ${SITE_URL}/zh/#chain-about`);
  lines.push(`- 06 Delivery Method & Acceptance Package / 交付方法与验收标准: ${SITE_URL}/#delivery | ${SITE_URL}/zh/#delivery`);
  lines.push(`- 07 Engagement Models, Comparison & FAQ / 合作方式、对比与常见问答: ${SITE_URL}/#engagement | ${SITE_URL}/zh/#engagement`, '');
  lines.push('## Engagement models / 合作方式', '');
  lines.push('- Advisory & Workflow Sprint (2–4 weeks) / 轻量陪跑与流程诊断（2–4 周）: process mapping, pilot scoping, prompt & review rulebook, weekly tuning.');
  lines.push('- End-to-End Custom Workflow Delivery (3–6 weeks) / 端到端定制工作流交付（3–6 周）: production automation across lead gen, CRM, warehousing, and product-testing tools, exception queues, audit logs, and full team handover.', '');
  lines.push('## Workflow blueprints (English)', '');
  for (const w of en) lines.push(`- [${w.data.title}](${SITE_URL}/workflows/${w.data.slug}/): ${w.data.summary}`);
  lines.push('', '## 工作流蓝图（中文）', '');
  for (const w of zh) lines.push(`- [${w.data.title}](${SITE_URL}/zh/workflows/${w.data.slug}/): ${w.data.summary}`);
  lines.push(...clusterDirectory());
  lines.push('## Contact', '');
  lines.push(`- Email: ${CONTACT.email}`);
  lines.push(`- GitHub: ${CONTACT.github}`);
  lines.push(`- X: ${CONTACT.x}`, '');
  lines.push('## Optional', '');
  lines.push(`- [Full knowledge base](${SITE_URL}/llms-full.txt): complete bilingual details, delivery process, engagement models, and 8 FAQs`);
  lines.push(`- [Sitemap](${SITE_URL}/sitemap-index.xml)`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
