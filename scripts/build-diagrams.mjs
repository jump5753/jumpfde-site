// Generates JumpFDE flat workflow diagrams (SVG) in public/diagrams/. Bilingual: -zh / -en.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUT = new URL('../public/diagrams/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const C = { cobalt: '#2563EB', cobaltDark: '#1D4ED8', slate: '#0F172A', slate2: '#334155', muted: '#64748B', line: '#E2E8F0', tint: '#EFF6FF', tint2: '#DBEAFE', bg: '#F8FAFC', white: '#FFFFFF', red: '#DC2626', redTint: '#FEF2F2', green: '#059669', greenTint: '#ECFDF5', amber: '#D97706', amberTint: '#FFFBEB' };
const FONT = "'Inter','Noto Sans CJK SC','Noto Sans',sans-serif";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function text(x, y, s, o = {}) {
  const { size = 16, weight = 500, fill = C.slate, anchor = 'start' } = o;
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
}
function rect(x, y, w, h, o = {}) {
  const { fill = C.white, stroke = C.line, r = 14, sw = 1.5, dash } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
function arrow(x1, y1, x2, y2, color = C.cobalt) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.5" marker-end="url(#ah-${color.slice(1)})"/>`;
}
function marker(color) {
  return `<marker id="ah-${color.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker>`;
}
function frame(w, h, lang, title, subtitle, body) {
  const cap = lang === 'zh' ? '流程示意图 / Workflow Diagram' : 'Workflow Diagram / 流程示意图';
  const brand = 'JumpFDE';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" font-family="${FONT}">
<defs>${[C.cobalt, C.slate2, C.red, C.green, C.muted].map(marker).join('')}</defs>
<rect width="${w}" height="${h}" fill="${C.bg}"/>
<rect x="0" y="0" width="${w}" height="6" fill="${C.cobalt}"/>
${text(48, 62, title, { size: 30, weight: 700 })}
${text(48, 92, subtitle, { size: 16, weight: 400, fill: C.muted })}
<g>${body}</g>
<line x1="48" y1="${h - 52}" x2="${w - 48}" y2="${h - 52}" stroke="${C.line}"/>
<rect x="48" y="${h - 40}" width="${lang === 'zh' ? 236 : 236}" height="26" rx="13" fill="${C.tint}"/>
${text(166, h - 22, cap, { size: 13, weight: 600, fill: C.cobaltDark, anchor: 'middle' })}
${text(w - 48, h - 22, brand, { size: 14, weight: 700, fill: C.slate2, anchor: 'end' })}
</svg>`;
}

// ---------- 1. 10 business domains map ----------
const domains = {
  zh: [
    ['01', '报价审图', '询价、规格与图纸核对，生成报价草稿'],
    ['02', '采购协同', '缺料汇总、询比价与回价整理'],
    ['03', '仓储库存', '出入库流水、多仓库存与预警'],
    ['04', '订单跟单', '订单进度跟踪、催办与异常提醒'],
    ['05', '工程资料与绘图辅助', '图纸、BOM 与工程资料整理核对'],
    ['06', '商务与多语客服', '多语询盘接待与重复问题答复草稿'],
    ['07', '制造与电商协同', '工厂生产与多平台订单、库存对齐'],
    ['08', '海外独立站 SEO/GEO', '搜索与 AI 引擎可见度内容流水线'],
    ['09', '出口单证与合规', '发票、装箱单、报关资料一致性核对'],
    ['10', '内部管理协作', '知识问答、审批流转与内部报表'],
  ],
  en: [
    ['01', 'Quoting & drawing review', 'RFQs, specs and drawings checked into quote drafts'],
    ['02', 'Procurement coordination', 'Shortage lists, supplier RFQs and quote collation'],
    ['03', 'Warehousing & inventory', 'Stock movements, multi-warehouse levels and alerts'],
    ['04', 'Order tracking', 'Order progress, reminders and exception alerts'],
    ['05', 'Engineering docs & drawing aid', 'Drawings, BOMs and engineering files organized'],
    ['06', 'Sales & multilingual support', 'Multilingual inquiries and repeat-question drafts'],
    ['07', 'Manufacturing & e-commerce sync', 'Factory output aligned with store orders and stock'],
    ['08', 'Overseas site SEO / GEO', 'Content pipeline for search and AI visibility'],
    ['09', 'Export documents & compliance', 'Invoices, packing lists and customs data checked'],
    ['10', 'Internal management & collaboration', 'Knowledge Q&A, approvals and internal reports'],
  ],
};
function domainsMap(lang) {
  const zh = lang === 'zh';
  const W = 1200, H = 760;
  let b = '';
  const items = domains[lang];
  const cw = 210, ch = 190, gx = 13, gy = 22;
  items.forEach((d, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const x = 48 + col * (cw + gx), y = 128 + row * (ch + gy);
    b += rect(x, y, cw, ch, { fill: C.white });
    b += rect(x + 18, y + 18, 44, 30, { fill: C.tint, stroke: C.tint, r: 8 });
    b += text(x + 40, y + 39, d[0], { size: 15, weight: 700, fill: C.cobalt, anchor: 'middle' });
    // wrap title
    const title = d[1];
    const lines = zh ? [title] : wrapEn(title, 18);
    lines.forEach((ln, k) => { b += text(x + 18, y + 82 + k * 24, ln, { size: zh ? 20 : 17, weight: 700 }); });
    const descLines = zh ? wrapZh(d[2], 11) : wrapEn(d[2], 24);
    const base = y + 82 + lines.length * 24 + 8;
    descLines.forEach((ln, k) => { b += text(x + 18, base + k * 20, ln, { size: 13, weight: 400, fill: C.slate2 }); });
    b += `<rect x="${x}" y="${y + ch - 6}" width="${cw}" height="6" rx="3" fill="${i % 2 ? C.tint2 : C.cobalt}" opacity="${i % 2 ? 1 : 0.85}"/>`;
  });
  const fy = 128 + 2 * ch + gy + 26;
  b += rect(48, fy, W - 96, 64, { fill: C.slate, stroke: C.slate, r: 14 });
  b += text(72, fy + 39, zh ? '共享底座：接入现有 ERP / 表格 / 邮箱 · 按企业规则计算 · 异常标红转人工 · 可私有或独立部署' : 'Shared base: connects existing ERP / sheets / email · calculates by your rules · flags exceptions for people · private or dedicated deployment', { size: zh ? 17 : 15, weight: 600, fill: C.white });
  return frame(W, H, lang, zh ? '制造与工贸企业 AI 数字化员工：10 大业务域' : 'AI digital employees for manufacturing & industrial trade: 10 business domains', zh ? '先选 1 个最耗时的业务域做真样本 Demo，跑顺后再按域扩展' : 'Start with a real-sample demo in the 1 most time-consuming domain, then extend domain by domain', b);
}
function wrapEn(s, n) {
  const words = s.split(' '); const out = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > n) { out.push(cur.trim()); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) out.push(cur);
  return out;
}
function wrapZh(s, n) {
  const out = []; for (let i = 0; i < s.length; i += n) out.push(s.slice(i, i + n)); return out;
}

// ---------- generic pipeline with exception branch ----------
function pipeline(lang, title, subtitle, steps, branch, outputs) {
  const zh = lang === 'zh';
  const W = 1200, H = 640;
  let b = '';
  const n = steps.length;
  const gap = 28;
  const cw = (W - 96 - gap * (n - 1)) / n;
  const y = 150, ch = 170;
  steps.forEach((s, i) => {
    const x = 48 + i * (cw + gap);
    const human = s.human;
    b += rect(x, y, cw, ch, { fill: human ? C.tint : C.white, stroke: human ? C.cobalt : C.line, sw: human ? 2 : 1.5 });
    b += `<circle cx="${x + 30}" cy="${y + 32}" r="16" fill="${human ? C.cobalt : C.slate}"/>`;
    b += text(x + 30, y + 38, String(i + 1), { size: 15, weight: 700, fill: C.white, anchor: 'middle' });
    const tl = zh ? wrapZh(s.t, 7) : wrapEn(s.t, 16);
    tl.forEach((ln, k) => { b += text(x + 16, y + 82 + k * 24, ln, { size: zh ? 19 : 16, weight: 700 }); });
    const dl = zh ? wrapZh(s.d, 9) : wrapEn(s.d, 22);
    const base = y + 82 + tl.length * 24 + 4;
    dl.forEach((ln, k) => { b += text(x + 16, base + k * 19, ln, { size: 13, weight: 400, fill: C.slate2 }); });
    if (i < n - 1) b += arrow(x + cw + 4, y + ch / 2, x + cw + gap - 4, y + ch / 2);
  });
  // branch row
  const by = y + ch + 70;
  const bw = (W - 96 - 40) / 2;
  b += rect(48, by, bw, 120, { fill: C.redTint, stroke: '#FECACA' });
  b += rect(66, by + 18, zh ? 150 : 190, 26, { fill: C.white, stroke: '#FECACA', r: 13 });
  b += text(66 + (zh ? 75 : 95), by + 36, branch.flag, { size: 13, weight: 700, fill: C.red, anchor: 'middle' });
  (zh ? wrapZh(branch.flagDesc, 26) : wrapEn(branch.flagDesc, 58)).forEach((ln, k) => { b += text(66, by + 72 + k * 20, ln, { size: 14, weight: 500, fill: C.slate }); });
  const x2 = 48 + bw + 40;
  b += rect(x2, by, bw, 120, { fill: C.greenTint, stroke: '#A7F3D0' });
  b += rect(x2 + 18, by + 18, zh ? 150 : 190, 26, { fill: C.white, stroke: '#A7F3D0', r: 13 });
  b += text(x2 + 18 + (zh ? 75 : 95), by + 36, branch.ok, { size: 13, weight: 700, fill: C.green, anchor: 'middle' });
  (zh ? wrapZh(branch.okDesc, 26) : wrapEn(branch.okDesc, 58)).forEach((ln, k) => { b += text(x2 + 18, by + 72 + k * 20, ln, { size: 14, weight: 500, fill: C.slate }); });
  // connectors from steps to branch
  const midX = 48 + (n - 1) * (cw + gap) + cw / 2;
  void midX; void outputs;
  return frame(W, H, lang, title, subtitle, b);
}

const P = {
  quoting: {
    zh: { title: '报价与审图：从询价到报价草稿', sub: 'AI 提取与计算，超常规项标红，报价由业务负责人确认后发出',
      steps: [ { t: '询价与图纸', d: '邮件、表格、扫描图纸或图片' }, { t: '提取规格', d: '识别尺寸、材质、数量与条款' }, { t: '按规则算价', d: '对照企业价格表与计算规则' }, { t: '生成报价草稿', d: '报价单及关联表格草稿' }, { t: '人工复核', d: '业务负责人确认后发送', human: true } ],
      branch: { flag: '异常标红', flagDesc: '超常规规格、条款冲突或识别不清的项目，自动标红进入待复核队列。', ok: '常规项', okDesc: '规则明确的常规项目按企业规则计算，并保留计算依据便于核对。' } },
    en: { title: 'Quoting & drawing review: from RFQ to quote draft', sub: 'AI extracts and calculates, unusual items are flagged, and a person approves the quote before it is sent',
      steps: [ { t: 'RFQ & drawings', d: 'Emails, sheets, scanned drawings or images' }, { t: 'Extract specs', d: 'Sizes, materials, quantities and terms' }, { t: 'Calculate by rules', d: 'Against your price sheets and rules' }, { t: 'Quote draft', d: 'Quotation and related sheet drafts' }, { t: 'Human review', d: 'Sales lead approves before sending', human: true } ],
      branch: { flag: 'Flagged exception', flagDesc: 'Unusual specs, conflicting terms or unclear readings are flagged and routed to a review queue.', ok: 'Routine items', okDesc: 'Routine items with clear rules are calculated by your company rules, with the basis kept for checking.' } },
  },
  procurement: {
    zh: { title: '采购与仓储协同：从缺料到入库对账', sub: '汇总缺料、整理供应商回价、记录库存流水，异常交由采购与仓管确认',
      steps: [ { t: '订单与库存', d: '订单需求、现有库存与在途数据' }, { t: '缺料汇总', d: '按物料汇总缺口并生成采购需求' }, { t: '询比价整理', d: '整理多家供应商回价成比价表' }, { t: '库存流水', d: '入库、出库与占用记录更新' }, { t: '人工确认', d: '采购下单与差异由负责人确认', human: true } ],
      branch: { flag: '差异标红', flagDesc: '回价模糊、单位不一致或账实差异的条目，标红交采购或仓管核对。', ok: '一致项', okDesc: '单位和数量一致的条目自动汇总，保留来源单据便于追溯。' } },
    en: { title: 'Procurement & warehousing: from shortage to stock reconciliation', sub: 'Shortages are summarized, supplier quotes collated, stock movements logged, and differences confirmed by staff',
      steps: [ { t: 'Orders & stock', d: 'Order demand, on-hand and in-transit data' }, { t: 'Shortage summary', d: 'Gaps grouped by material into purchase needs' }, { t: 'Quote collation', d: 'Supplier replies organized into a comparison' }, { t: 'Stock ledger', d: 'Inbound, outbound and reserved updates' }, { t: 'Human approval', d: 'Purchase orders and differences approved', human: true } ],
      branch: { flag: 'Flagged difference', flagDesc: 'Unclear quotes, mismatched units or stock differences are flagged for purchasing or warehouse staff.', ok: 'Matching items', okDesc: 'Items with consistent units and quantities are summarized automatically, keeping source documents for tracing.' } },
  },
  orderdocs: {
    zh: { title: '跟单与出口单证：从订单到单证核对', sub: '跟踪订单节点、准备进度回复草稿，并核对发票、装箱单与报关资料',
      steps: [ { t: '订单与节点', d: '订单、生产、验货与出运节点' }, { t: '进度汇总', d: '汇总各节点状态与延期风险' }, { t: '客户进度草稿', d: '准备中英文进度回复草稿' }, { t: '单证一致性核对', d: '发票、装箱单、报关资料互相比对' }, { t: '人工确认', d: '跟单员确认回复与单证', human: true } ],
      branch: { flag: '不一致标红', flagDesc: '数量、重量、品名或条款不一致，以及延期风险，标红提醒跟单员。', ok: '一致项', okDesc: '各单证字段一致时生成核对清单，方便归档和交接。' } },
    en: { title: 'Order tracking & export documents: from order to document check', sub: 'Milestones are tracked, progress replies drafted, and invoices, packing lists and customs data cross-checked',
      steps: [ { t: 'Order milestones', d: 'Order, production, inspection and shipping' }, { t: 'Progress summary', d: 'Status and delay risks across milestones' }, { t: 'Progress reply draft', d: 'Customer update drafts prepared' }, { t: 'Document cross-check', d: 'Invoice, packing list and customs data' }, { t: 'Human approval', d: 'Coordinator confirms replies and docs', human: true } ],
      branch: { flag: 'Flagged mismatch', flagDesc: 'Mismatched quantity, weight, description or terms, and delay risks, are flagged for the coordinator.', ok: 'Matching items', okDesc: 'When document fields match, a check list is generated for filing and handover.' } },
  },
};

// ---------- delivery cadence ----------
function cadence(lang) {
  const zh = lang === 'zh';
  const W = 1200, H = 560;
  const steps = zh ? [
    ['01', '3–5 天', '流程诊断', '看真实单据、表格与系统，选定最痛的 1 条流程'],
    ['02', '1–2 周', '真样本 Demo', '用你提供的脱敏样本跑一遍，逐项对数'],
    ['03', '3–6 周', '轻装上线与验收', '接入现有系统，并行试跑，按基线验收并交接'],
    ['04', '跑顺之后', '按域扩展', '第一条流程稳定后，再扩展到其他业务域'],
  ] : [
    ['01', '3–5 days', 'Process diagnosis', 'Review real documents, sheets and systems; pick the 1 most painful workflow'],
    ['02', '1–2 weeks', 'Real-sample demo', 'Run your redacted samples and check results item by item'],
    ['03', '3–6 weeks', 'Light go-live & acceptance', 'Connect existing systems, run in parallel, accept against baseline, hand over'],
    ['04', 'Once stable', 'Extend by domain', 'After the first workflow is stable, extend to other business domains'],
  ];
  let b = '';
  const cw = 255, gap = 28, y = 160, ch = 260;
  steps.forEach((s, i) => {
    const x = 48 + i * (cw + gap);
    b += rect(x, y, cw, ch, { fill: i === 1 ? C.tint : C.white, stroke: i === 1 ? C.cobalt : C.line, sw: i === 1 ? 2 : 1.5 });
    b += text(x + 22, y + 46, s[0], { size: 16, weight: 700, fill: C.muted });
    b += rect(x + 22, y + 64, 120, 36, { fill: i === 1 ? C.cobalt : C.slate, stroke: i === 1 ? C.cobalt : C.slate, r: 18 });
    b += text(x + 82, y + 88, s[1], { size: 16, weight: 700, fill: C.white, anchor: 'middle' });
    b += text(x + 22, y + 146, s[2], { size: zh ? 24 : 20, weight: 700 });
    (zh ? wrapZh(s[3], 12) : wrapEn(s[3], 26)).forEach((ln, k) => { b += text(x + 22, y + 182 + k * 22, ln, { size: 14, weight: 400, fill: C.slate2 }); });
    if (i < 3) b += arrow(x + cw + 4, y + ch / 2, x + cw + gap - 4, y + ch / 2);
  });
  return frame(W, H, lang, zh ? '交付节奏：诊断 → 真样本 Demo → 上线验收 → 按域扩展' : 'Delivery cadence: diagnosis → real-sample demo → go-live & acceptance → extend by domain', zh ? '每一步都有明确产出和人工确认节点，时间按流程复杂度调整' : 'Each step has a clear output and a human checkpoint; timing adjusts to workflow complexity', b);
}

// ---------- review & exception loop ----------
function reviewLoop(lang) {
  const zh = lang === 'zh';
  const W = 1200, H = 600;
  let b = '';
  const y = 170;
  // inputs
  b += rect(48, y, 220, 230, { fill: C.white });
  b += text(70, y + 40, zh ? '输入' : 'Inputs', { size: 14, weight: 700, fill: C.cobalt });
  (zh ? ['询价单 / 订单', '图纸 / 表格', '邮件 / 聊天记录', 'ERP 导出数据'] : ['RFQs / orders', 'Drawings / sheets', 'Emails / chats', 'ERP exports']).forEach((s, i) => {
    b += rect(70, y + 58 + i * 40, 176, 30, { fill: C.bg, r: 8 });
    b += text(84, y + 78 + i * 40, s, { size: 14, weight: 500, fill: C.slate2 });
  });
  b += arrow(272, y + 115, 318, y + 115);
  // AI engine
  b += rect(322, y, 250, 230, { fill: C.slate, stroke: C.slate });
  b += text(344, y + 40, zh ? 'AI 工作流' : 'AI workflow', { size: 14, weight: 700, fill: '#93C5FD' });
  b += text(344, y + 78, zh ? '提取 · 计算 · 起草' : 'Extract · calculate · draft', { size: zh ? 22 : 20, weight: 700, fill: C.white });
  (zh ? ['按企业规则与价格表计算', '连接现有 ERP，不替换', '每一步保留来源与日志'] : ['Calculates by your rules & price sheets', 'Connects to your ERP, no replacement', 'Keeps sources and logs per step']).forEach((s, i) => {
    b += text(344, y + 118 + i * 30, '· ' + s, { size: 14, weight: 400, fill: '#CBD5E1' });
  });
  // split
  b += arrow(576, y + 80, 640, y + 50, C.green);
  b += arrow(576, y + 150, 640, y + 190, C.red);
  b += rect(644, y - 20, 250, 120, { fill: C.greenTint, stroke: '#A7F3D0' });
  b += text(666, y + 16, zh ? '常规项' : 'Routine items', { size: 18, weight: 700, fill: C.green });
  (zh ? ['规则明确，自动生成草稿', '附计算依据，便于抽查'] : ['Clear rules → draft generated', 'Basis attached for spot checks']).forEach((s, i) => { b += text(666, y + 46 + i * 24, s, { size: 14, weight: 400, fill: C.slate2 }); });
  b += rect(644, y + 130, 250, 120, { fill: C.redTint, stroke: '#FECACA' });
  b += text(666, y + 166, zh ? '异常标红' : 'Flagged exceptions', { size: 18, weight: 700, fill: C.red });
  (zh ? ['超常规、冲突、低置信度', '进入待复核队列，不自动外发'] : ['Unusual, conflicting, low confidence', 'Goes to review queue, never auto-sent']).forEach((s, i) => { b += text(666, y + 196 + i * 24, s, { size: 14, weight: 400, fill: C.slate2 }); });
  b += arrow(898, y + 40, 944, y + 90, C.slate2);
  b += arrow(898, y + 190, 944, y + 140, C.slate2);
  b += rect(948, y, 204, 230, { fill: C.tint, stroke: C.cobalt, sw: 2 });
  b += text(970, y + 40, zh ? '人工复核' : 'Human review', { size: 14, weight: 700, fill: C.cobalt });
  b += text(970, y + 78, zh ? '负责人确认' : 'Owner approves', { size: zh ? 22 : 20, weight: 700 });
  (zh ? ['确认、修改或退回', '对外发送前必须放行', '修改记录回流规则'] : ['Approve, edit or return', 'Required before anything is sent', 'Edits feed back into rules']).forEach((s, i) => { b += text(970, y + 118 + i * 30, '· ' + s, { size: 14, weight: 400, fill: C.slate2 }); });
  return frame(W, H, lang, zh ? '人工复核与异常处理：AI 起草，人来拍板' : 'Human review & exceptions: AI drafts, people decide', zh ? '常规项提速，异常项标红转人工，关键动作始终由负责人确认' : 'Routine items move faster, exceptions are flagged for people, and key actions stay with the owner', b);
}

// ---------- general AI vs enterprise workflow ----------
function generalVs(lang) {
  const zh = lang === 'zh';
  const W = 1200, H = 600;
  let b = '';
  const cols = zh ? [
    ['通用 AI 聊天', ['适合：写文案、查资料、头脑风暴', '按对话逐次提问，依赖提问技巧', '不直接连接 ERP、库存与订单', '结果需要人工复制到业务系统'], C.white, C.line],
    ['桌面助手', ['适合：个人电脑上的文件整理', '以个人任务为主', '多人协作、权限与审计较弱', '跨部门流程需要额外拼接'], C.white, C.line],
    ['JumpFDE 企业级定制工作流', ['围绕企业真实流程与规则搭建', '连接现有 ERP / 表格 / 邮箱', '异常标红转人工，保留日志', '源码与文档交接，可私有部署'], C.tint, C.cobalt],
  ] : [
    ['General AI chat', ['Good for: copy, research, brainstorming', 'Prompted conversation by conversation', 'Not directly tied to ERP, stock or orders', 'Results copied into business systems by hand'], C.white, C.line],
    ['Desktop assistants', ['Good for: personal file tasks on one computer', 'Centered on individual tasks', 'Weaker multi-user roles and audit trails', 'Cross-team processes need extra glue'], C.white, C.line],
    ['JumpFDE custom enterprise workflow', ['Built around your real process and rules', 'Connects existing ERP / sheets / email', 'Exceptions flagged for people, with logs', 'Code and docs handed over, private deploy'], C.tint, C.cobalt],
  ];
  const cw = 352, gap = 24, y = 140, ch = 330;
  cols.forEach((c, i) => {
    const x = 48 + i * (cw + gap);
    b += rect(x, y, cw, ch, { fill: c[2], stroke: c[3], sw: i === 2 ? 2.5 : 1.5 });
    b += rect(x + 22, y + 22, 40, 8, { fill: i === 2 ? C.cobalt : '#CBD5E1', stroke: i === 2 ? C.cobalt : '#CBD5E1', r: 4 });
    (zh ? [c[0]] : wrapEn(c[0], 26)).forEach((ln, k) => { b += text(x + 22, y + 72 + k * 28, ln, { size: 22, weight: 700 }); });
    const start = y + 72 + (zh ? 1 : wrapEn(c[0], 26).length) * 28 + 16;
    c[1].forEach((s, k) => {
      const lines = zh ? [s] : wrapEn(s, 36);
      const yy = start + k * 52;
      b += `<circle cx="${x + 30}" cy="${yy - 5}" r="5" fill="${i === 2 ? C.cobalt : C.muted}"/>`;
      lines.forEach((ln, m) => { b += text(x + 46, yy + m * 20, ln, { size: 15, weight: 500, fill: C.slate2 }); });
    });
  });
  return frame(W, H, lang, zh ? '通用 AI 聊天、桌面助手与企业级定制工作流' : 'General AI chat, desktop assistants and custom enterprise workflows', zh ? '三者可以配合使用：通用工具处理个人任务，定制工作流负责进入业务系统的流程' : 'They can work together: general tools for personal tasks, custom workflows for processes that run inside business systems', b);
}

const files = {};
for (const lang of ['zh', 'en']) {
  files[`domains-10-${lang}.svg`] = domainsMap(lang);
  for (const k of Object.keys(P)) {
    const d = P[k][lang];
    const name = { quoting: 'quoting-drawing-review', procurement: 'procurement-warehousing', orderdocs: 'order-tracking-export-docs' }[k];
    files[`${name}-${lang}.svg`] = pipeline(lang, d.title, d.sub, d.steps, d.branch);
  }
  files[`delivery-cadence-${lang}.svg`] = cadence(lang);
  files[`review-exception-loop-${lang}.svg`] = reviewLoop(lang);
  files[`general-ai-vs-workflow-${lang}.svg`] = generalVs(lang);
}
for (const [n, s] of Object.entries(files)) writeFileSync(join(OUT, n), s);
console.log(Object.keys(files).join('\n'));
