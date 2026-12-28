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

function list(title: string, items: string[]) {
  return [`**${title}**`, '', ...items.map((i) => `- ${i}`), ''];
}

export const GET: APIRoute = async () => {
  const { en, zh } = await load();
  const out: string[] = [];
  out.push('# JumpFDE: Full Knowledge Base / 完整资料', '');
  out.push(`Source: ${SITE_URL}/ · Concise directory: ${SITE_URL}/llms.txt`, '');

  for (const [locale, items] of [['en', en], ['zh', zh]] as const) {
    const ui = t(locale);
    const zh = locale === 'zh';
    const home = zh ? `${SITE_URL}/zh/` : `${SITE_URL}/`;
    out.push('---', '', `# ${zh ? '中文' : 'English'}`, '');
    out.push(`## ${ui.hero.title}`, '', `URL: ${home}`, '', ui.hero.sub, '', ui.hero.trust.map((x) => `- ${x}`).join('\n'), '');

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
      const url = zh ? `${SITE_URL}/zh/workflows/${d.slug}/` : `${SITE_URL}/workflows/${d.slug}/`;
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

  out.push('---', '', '## Contact', '');
  out.push(`- Email: ${CONTACT.email}`, `- GitHub: ${CONTACT.github}`, `- X: ${CONTACT.x}`, '', '© 2026 JumpFDE', '');
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
