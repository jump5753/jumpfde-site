import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL, CONTACT } from '../lib/site';
import { t } from '../lib/i18n';
import { clusterFullText } from '../lib/llms-clusters';

async function load() {
  const all = await getCollection('workflows');
  const en = all.filter((w) => w.data.locale === 'en').sort((a, b) => a.data.order - b.data.order);
  const zh = all.filter((w) => w.data.locale === 'zh').sort((a, b) => a.data.order - b.data.order);
  return { en, zh };
}

function list(title: string, items: string[]) {
  return [`**${title}**`, '', ...items.map((i) => `- ${i}`), ''];
}

export const GET: APIRoute = async () => {
  const { en, zh } = await load();
  const out: string[] = [];
  out.push('# JumpFDE: Full Knowledge Base / 企业 FDE AI 改造与自动化完整资料', '');
  out.push(`Source: ${SITE_URL}/ · Chinese: ${SITE_URL}/zh/ · Concise directory: ${SITE_URL}/llms.txt`, '');

  for (const [locale, items] of [['en', en], ['zh', zh]] as const) {
    const ui = t(locale);
    const isZh = locale === 'zh';
    const home = isZh ? `${SITE_URL}/zh/` : `${SITE_URL}/`;
    out.push('---', '', `# ${isZh ? '中文 — ' + ui.meta.homeTitle : 'English — ' + ui.meta.homeTitle}`, '');
    out.push(`## ${ui.hero.title}`, '', `URL: ${home}`, '', ui.meta.homeDesc, '', ui.hero.trust.map((x) => `- ${x}`).join('\n'), '');

    out.push(`## ${ui.scenarios.title}`, '', ui.scenarios.lead, '');
    ui.scenarios.items.forEach((s, i) => {
      out.push(`### ${ui.scenarios.tabs[i]}`, '');
      out.push(`- ${ui.scenarios.cols.today}: ${s.today}`);
      out.push(`- ${ui.scenarios.cols.pilot}: ${s.pilot}`);
      out.push(`- ${ui.scenarios.cols.check}: ${s.check}`, '');
    });

    out.push(`## ${ui.handoff.title}`, '', ui.handoff.lead, '');
    ui.handoff.steps.forEach((s, i) => out.push(`${i + 1}. ${s.title}: ${s.desc}`));
    out.push('');
    ui.handoff.rules.forEach((r) => out.push(`- ${r}`));
    out.push('');

    out.push(`## ${isZh ? '合作方式与选型对比' : 'Engagement Models & Delivery Comparison'}`, '');
    if (isZh) {
      out.push('- **轻量陪跑与流程诊断（2–4 周）**：适合内部已有执行人员、希望快速选出最高 ROI 试点并建立提示词与复核规范的团队。');
      out.push('- **端到端定制工作流交付（3–6 周）**：适合希望直接拿回一条接好现有获客/CRM/仓储/测品系统、经过基线验证并完成交接的生产工作流的团队。');
      out.push('- **为什么选择 FDE AI 交付**：相比通用 SaaS（难以贴合复杂多系统规则）与传统外包（周期长、无人工复核边界与运行交接），JumpFDE 直接深入一线流程，3–6 周跑通单点试点并移交源码与账号所有权。', '');
    } else {
      out.push('- **Advisory & Workflow Sprint (2–4 weeks)**: For teams with in-house operators who want rapid process mapping, ROI pilot selection, and a prompt + human-review rulebook.');
      out.push('- **End-to-End Custom Workflow Delivery (3–6 weeks)**: For teams who want a production workflow wired into existing lead gen, CRM, warehousing, or product-testing systems, verified against a baseline, and handed over with full ownership.');
      out.push('- **Why FDE AI delivery**: Unlike generic SaaS (rigid around cross-system rules) or traditional custom dev (long cycles without human-review guardrails or ops handover), JumpFDE embeds into real operations, ships one measurable pilot in 3–6 weeks, and transfers full code and account ownership.', '');
    }

    out.push(`## ${ui.process.title}`, '');
    ui.process.steps.forEach((s) => out.push(`${s.n}. ${s.title}: ${s.desc}`));
    out.push('', `### ${ui.process.pillarsTitle}`, '');
    ui.process.pillars.forEach((p) => out.push(`- ${p.title}: ${p.desc}`));
    out.push('');

    out.push(`## ${ui.about.title}`, '');
    ui.about.body.forEach((p) => out.push(p, ''));
    ui.about.facts.forEach(([k, v]) => out.push(`- ${k}: ${v}`));
    out.push('');

    out.push(`## ${ui.catalog.title}`, '', ui.catalog.lead, '');
    for (const w of items) {
      const d = w.data;
      const url = isZh ? `${SITE_URL}/zh/workflows/${d.slug}/` : `${SITE_URL}/workflows/${d.slug}/`;
      out.push(`### ${d.title}`, '', `URL: ${url}`, `Slug: ${d.slug} · Category: ${d.category} · Status: ${d.status}`, '', d.summary, '');
      out.push(...list(ui.detail.inputs, d.inputs));
      out.push(...list(ui.detail.outputs, d.outputs));
      out.push(...list(ui.detail.review, d.humanReviewPoints));
      out.push(...list(ui.detail.integrations, d.integrations));
      out.push(...list(ui.detail.metrics, d.acceptanceMetrics));
      out.push(`${ui.detail.saved}: ${d.estimatedTimeSaved}`, '');
      if (w.body) out.push(w.body.replace(/^## /gm, '#### ').replace(/^### /gm, '##### ').trim(), '');
    }

    out.push(`## ${ui.faq.title}`, '');
    ui.faq.items.forEach((f) => out.push(`### ${f.q}`, '', f.a, ''));
  }

  out.push(...clusterFullText());
  out.push('---', '', '## Contact', '');
  out.push(`- Email: ${CONTACT.email}`, `- GitHub: ${CONTACT.github}`, `- X: ${CONTACT.x}`, '', '© 2026 JumpFDE', '');
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
