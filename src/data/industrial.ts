import type { L, PageDef, Card, QA, Block } from './types';

const l = (en: string, zh: string): L => ({ en, zh });
const c = (title: L, body: L, kicker?: L, href?: string): Card => ({ title, body, kicker, href, ...(href ? { footer: l('View ↗', '查看 ↗') } : {}) });
const HOME = { name: l('Home', '首页'), path: '/' };
const SVC = { name: l('Services', '改造服务'), path: '/services/' };
const CASES = { name: l('Cases & scenarios', '案例与场景'), path: '/cases/' };
const BENCH = l('Example Benchmark', '示例基准');

const benchNote = l('Example Benchmark: illustrative planning figures based on a sample weekly volume, not measured client results. Validate with your own baseline during a real-sample demo.', '示例基准：基于假设每周单量的规划示意数字，并非客户实测结果。请在真样本 Demo 中用你自己的基线验证。');

export function diagram(name: string, alt: L, caption: L, size: [number, number], title?: L): Block {
  return {
    type: 'diagram',
    eyebrow: l('Workflow Diagram', '流程示意图'),
    title: title ?? l('Workflow diagram', '流程示意图'),
    src: { en: `/diagrams/${name}-en.svg`, zh: `/diagrams/${name}-zh.svg` },
    alt,
    caption,
    width: size[0],
    height: size[1],
  };
}

export const domains: { n: string; title: L; body: L; href?: string }[] = [
  { n: '01', title: l('Quoting & drawing review', '报价审图'), body: l('RFQs, specs and drawings are read, calculated by your pricing rules and drafted as quotations, with unusual items flagged.', '读取询价、规格与图纸，按企业计价规则计算并生成报价草稿，超常规项自动标红。'), href: '/services/quoting-drawing-review/' },
  { n: '02', title: l('Procurement coordination', '采购协同'), body: l('Material shortages are summarized, supplier replies are organized into comparison sheets, and unclear quotes wait for purchasing.', '汇总物料缺口，把供应商回价整理成比价表，模糊的回价留给采购核对。'), href: '/services/procurement-warehousing/' },
  { n: '03', title: l('Warehousing & inventory', '仓储库存'), body: l('Inbound, outbound and reserved stock are logged, multi-warehouse levels are reconciled, and low-stock or slow-moving items are flagged.', '记录入库、出库与占用，核对多仓库存，低库存或呆滞物料自动提醒。'), href: '/services/procurement-warehousing/' },
  { n: '04', title: l('Order tracking', '订单跟单'), body: l('Order, production, inspection and shipping milestones are tracked, and progress reply drafts are prepared for customers.', '跟踪订单、生产、验货与出运节点，为客户准备进度回复草稿。'), href: '/services/order-tracking-export-docs/' },
  { n: '05', title: l('Engineering documents & drawing aid', '工程资料与绘图辅助'), body: l('Drawings, BOMs and engineering files are organized, checked for missing dimensions and prepared as revision drafts for engineers.', '整理图纸、BOM 与工程资料，检查缺失尺寸，为工程师准备修改草稿。') },
  { n: '06', title: l('Sales & multilingual support', '商务与多语客服'), body: l('Overseas inquiries are summarized in Chinese for the team, and repeat questions get reply drafts in the customer language.', '海外询盘整理成中文摘要给团队，重复问题生成客户语言的回复草稿。'), href: '/services/foreign-trade/' },
  { n: '07', title: l('Manufacturing & e-commerce coordination', '制造与电商协同'), body: l('Factory output, store orders and shared inventory are aligned so production and online sales see the same numbers.', '对齐工厂产出、店铺订单与共用库存，让生产和线上销售看到同一套数字。') },
  { n: '08', title: l('Overseas site SEO / GEO', '海外独立站 SEO/GEO'), body: l('Product and category content is prepared for search engines and AI answer engines, with review before publishing.', '为搜索引擎和 AI 问答引擎准备产品与类目内容，发布前保留审核。'), href: '/workflows/seo-geo-growth-pipeline/' },
  { n: '09', title: l('Export documents & compliance', '出口单证与合规'), body: l('Invoices, packing lists and customs data are cross-checked, and mismatches in quantity, weight or description are flagged.', '互相核对发票、装箱单与报关资料，数量、重量或品名不一致时标红。'), href: '/services/order-tracking-export-docs/' },
  { n: '10', title: l('Internal management & collaboration', '内部管理协作'), body: l('Staff ask questions against approved internal documents, and approvals are routed to the right owners.', '员工基于已审核的内部文档提问，审批流转给对应负责人。'), href: '/services/internal-ai/' },
];

export const guarantees: Card[] = [
  c(l('Keep your existing ERP and systems', '不换原有 ERP 与系统'), l('Workflows connect to the ERP, spreadsheets, email and messaging tools you already use. Staff keep working where they work today.', '工作流接入你已经在用的 ERP、表格、邮箱和即时通讯工具，员工继续在原来的地方工作。'), l('Guarantee 01', '保障 01')),
  c(l('Calculated by your company rules', '按企业规则算准'), l('Prices, material usage and stock figures follow your own price sheets, formulas and rules, and each result keeps its basis for checking.', '价格、用料和库存数字按你自己的价格表、公式和规则计算，每个结果都保留计算依据便于核对。'), l('Guarantee 02', '保障 02')),
  c(l('Exceptions flagged for people', '异常标红转人工'), l('Unusual specs, conflicting terms, missing fields or low-confidence readings are flagged and routed to a review queue instead of being decided automatically.', '超常规规格、条款冲突、缺失字段或低置信度识别会被标红并进入复核队列，而不是由系统自动拍板。'), l('Guarantee 03', '保障 03')),
  c(l('Private or dedicated deployment', '私有或独立部署'), l('Workflows can run in your own cloud account or a dedicated environment, with least-privilege access, and source code and documentation are handed over.', '工作流可以运行在你自己的云账号或独立环境中，遵循最小权限，并交接源码与文档。'), l('Guarantee 04', '保障 04')),
];

export const cadence: { title: L; body: L }[] = [
  { title: l('Process diagnosis · 3–5 days', '流程诊断 · 3–5 天'), body: l('Review real documents, spreadsheets and systems with the people doing the work, and pick the 1 most painful workflow.', '和实际做事的人一起看真实单据、表格和系统，选出最痛的 1 条流程。') },
  { title: l('Real-sample demo · 1–2 weeks', '真样本 Demo · 1–2 周'), body: l('Run your redacted samples through a working demo and check the results item by item against how your team handles them today.', '用你提供的脱敏样本跑一遍可运行的 Demo，和团队现在的处理结果逐项对数。') },
  { title: l('Light go-live & acceptance · 3–6 weeks', '轻装上线与验收 · 3–6 周'), body: l('Connect existing systems, run in parallel with the current process, accept against the agreed baseline and hand over.', '接入现有系统，与原流程并行试跑，按约定基线验收并完成交接。') },
  { title: l('Extend by domain once stable', '跑顺后按域扩展'), body: l('After the first workflow runs reliably, extend to the next business domain on the same shared base.', '第一条流程稳定运行后，在同一套底座上扩展到下一个业务域。') },
];

export const publicFaqs: QA[] = [
  { q: l('Do we need to replace our ERP or existing systems?', '需要更换现有 ERP 或系统吗？'), a: l('No. Workflows are built around the ERP, spreadsheets, email and messaging tools you already use, and connect to them through exports, APIs or structured sheets. Any interface limits are identified during the 3–5 day diagnosis.', '不需要。工作流围绕你已经在用的 ERP、表格、邮箱和即时通讯工具搭建，通过导出文件、API 或结构化表格接入。接口限制会在 3–5 天的流程诊断中提前确认。') },
  { q: l('How is our data protected, and can it be deployed privately?', '数据如何保护，能否私有部署？'), a: l('Yes. Workflows can run in your own cloud account or a dedicated environment with least-privilege access, and source code, configuration and documentation are handed over. Send only redacted documents or spreadsheets for the first demo.', '可以。工作流可以运行在你自己的云账号或独立环境中，遵循最小权限，源码、配置和文档都会交接。第一次 Demo 只需发送脱敏后的单据或表格。') },
  { q: l('What happens when AI is unsure or makes a mistake?', 'AI 拿不准或出错怎么办？'), a: l('Uncertain, conflicting or unusual items are flagged and routed to a review queue, and quotes, replies and documents are approved by a person before they go out. Accuracy is measured on your own samples during the 1–2 week real-sample demo.', '不确定、有冲突或超常规的条目会被标红并进入复核队列，报价、回复和单证在发出前都由人工确认。准确率会在 1–2 周的真样本 Demo 中用你自己的样本衡量。') },
  { q: l('How long does a pilot take, and how is it accepted?', '试点要多久，如何验收？'), a: l('The usual cadence is 3–5 days of process diagnosis, 1–2 weeks for a real-sample demo, and 3–6 weeks for light go-live and acceptance. Acceptance compares handling time and error checks against the baseline recorded before the pilot.', '通常节奏是 3–5 天流程诊断、1–2 周真样本 Demo、3–6 周轻装上线与验收。验收会把处理耗时和错误检查结果与试点前记录的基线对比。') },
];

const domainCards: Card[] = domains.map((d) => ({ kicker: { en: 'Domain ' + d.n, zh: '业务域 ' + d.n }, title: d.title, body: d.body, href: d.href, ...(d.href ? { footer: l('View ↗', '查看 ↗') } : {}) }));

const domainsDiagram = diagram('domains-10',
  l('Workflow diagram of 10 AI digital employee business domains for manufacturing and industrial-trade companies', '制造与工贸企业 AI 数字化员工 10 大业务域流程示意图'),
  l('Workflow Diagram: the 10 business domains share one base — existing systems, company rules, flagged exceptions and private deployment.', '流程示意图：10 大业务域共享同一底座——现有系统、企业规则、异常标红与私有部署。'),
  [1200, 760], l('Map of the 10 business domains', '10 大业务域全景图'));
const cadenceDiagram = diagram('delivery-cadence',
  l('Workflow diagram of the 4-step delivery cadence from diagnosis to extension by domain', '从流程诊断到按域扩展的四步交付节奏流程示意图'),
  l('Workflow Diagram: 3–5 days diagnosis → 1–2 weeks real-sample demo → 3–6 weeks go-live and acceptance → extend by domain.', '流程示意图：3–5 天流程诊断 → 1–2 周真样本 Demo → 3–6 周上线与验收 → 按域扩展。'),
  [1200, 560], l('Delivery cadence in 4 steps', '四步交付节奏'));
const reviewDiagram = diagram('review-exception-loop',
  l('Workflow diagram of human review where routine items become drafts and exceptions are routed to people', '人工复核流程示意图：常规项生成草稿，异常项标红转人工'),
  l('Workflow Diagram: AI extracts, calculates and drafts; exceptions are routed to review and a person approves before anything is sent.', '流程示意图：AI 负责提取、计算和起草；异常项标红，任何对外发送前都由人工确认。'),
  [1200, 600], l('How review and exceptions work', '复核与异常如何处理'));
const quotingDiagram = diagram('quoting-drawing-review',
  l('Workflow diagram of quoting and drawing review from RFQ to approved quote draft', '报价与审图从询价到报价草稿确认的流程示意图'),
  l('Workflow Diagram: RFQ and drawings → extract specs → calculate by rules → quote draft → human review.', '流程示意图：询价与图纸 → 提取规格 → 按规则算价 → 生成报价草稿 → 人工复核。'),
  [1200, 640], l('Quoting and drawing review flow', '报价与审图流程'));
const procurementDiagram = diagram('procurement-warehousing',
  l('Workflow diagram of procurement and warehousing coordination from shortage to stock reconciliation', '采购与仓储协同从缺料到入库对账的流程示意图'),
  l('Workflow Diagram: orders and stock → shortage summary → quote collation → stock ledger → human approval.', '流程示意图：订单与库存 → 缺料汇总 → 询比价整理 → 库存流水 → 人工确认。'),
  [1200, 640], l('Procurement and warehousing flow', '采购与仓储协同流程'));
const orderDocsDiagram = diagram('order-tracking-export-docs',
  l('Workflow diagram of order tracking and export document checks from order to approved documents', '跟单与出口单证从订单到单证确认的流程示意图'),
  l('Workflow Diagram: order milestones → progress summary → reply draft → document cross-check → human approval.', '流程示意图：订单与节点 → 进度汇总 → 客户进度草稿 → 单证一致性核对 → 人工确认。'),
  [1200, 640], l('Order tracking and export documents flow', '跟单与出口单证流程'));

const cadenceBlock: Block = { type: 'steps', eyebrow: l('Delivery cadence', '交付节奏'), title: l('Four steps from diagnosis to extension', '从诊断到扩展的四个步骤'), items: cadence };
const guaranteeBlock: Block = { type: 'cards', eyebrow: l('Reliability', '可靠性保障'), title: l('Four engineering guarantees', '4 条工程可靠性保障'), cols: 4, items: guarantees };

// ---------------- SERVICES ----------------
export const industrialServicePages: PageDef[] = [
  {
    path: '/services/manufacturing-trade/',
    kind: 'service',
    benchmark: true,
    metaTitle: l('AI Digital Employees for Manufacturing & Industrial-Trade Companies | JumpFDE', '制造与工贸企业 AI 数字化员工｜JumpFDE'),
    metaDesc: l('JumpFDE builds AI digital employees for manufacturing and industrial-trade companies across 10 business domains, from quoting and drawing review to export documents, without replacing your ERP.', 'JumpFDE 为制造与工贸企业搭建 AI 数字化员工，覆盖报价审图到出口单证等 10 大业务域，不更换现有 ERP。'),
    eyebrow: l('By audience', '按受众'),
    title: l('AI digital employees for manufacturing and industrial-trade companies', '制造与工贸企业的 AI 数字化员工'),
    lead: l('For factories and industrial-trade companies that quote, purchase, store, track orders and prepare export documents every day. Start with 1 painful workflow, prove it on redacted real samples, then extend by domain.', '面向每天都在报价、采购、仓储、跟单和准备出口单证的工厂与工贸企业。先从 1 条最痛的流程开始，用脱敏真实样本验证，再按业务域扩展。'),
    chips: [l('10 business domains', '10 大业务域'), l('Keep your ERP', '不换原有 ERP'), l('Human review', '人工复核')],
    crumbs: [HOME, SVC, { name: l('Manufacturing & industrial trade', '制造与工贸企业'), path: '/services/manufacturing-trade/' }],
    blocks: [
      { type: 'prose', eyebrow: l('Definition', '定义'), title: l('What are AI digital employees for manufacturing and industrial trade?', '什么是制造与工贸企业的 AI 数字化员工？'), paragraphs: [
        l('An AI digital employee is a workflow that takes over the routine preparation inside one business role: it reads incoming documents, calculates by company rules, drafts outputs and records what it did, while people review exceptions and approve anything that leaves the company. JumpFDE builds these workflows for manufacturing and industrial-trade companies across 10 business domains.', 'AI 数字化员工，是接手某个业务岗位中常规准备工作的工作流：读取收到的单据，按企业规则计算，起草输出并记录过程，异常由人工复核，任何对外发出的内容都由人确认。JumpFDE 为制造与工贸企业搭建这类工作流，覆盖 10 大业务域。'),
        l('The usual starting point is the workflow that costs the most hours each week, such as quoting from drawings, chasing supplier quotes or checking export documents. A 3–5 day diagnosis picks that workflow, and a 1–2 week real-sample demo shows how it performs on your own redacted documents.', '通常的起点，是每周最耗工时的那条流程，比如按图纸报价、追供应商回价或核对出口单证。3–5 天的流程诊断选出这条流程，1–2 周的真样本 Demo 用你自己的脱敏单据展示效果。'),
      ] },
      domainsDiagram,
      { type: 'cards', eyebrow: l('Where time goes', '时间花在哪里'), title: l('Typical bottlenecks in factories and trading companies', '工厂与工贸企业的常见瓶颈'), cols: 3, items: [
        c(l('Quotes copied across sheets', '报价在多张表之间反复抄写'), l('One change in size or material means recalculating and retyping the quote, production sheet and packing list.', '尺寸或材质一改，报价单、生产单和装箱单就要重新计算和抄写。')),
        c(l('Supplier replies in many formats', '供应商回价格式五花八门'), l('Prices arrive as messages, screenshots and spreadsheets and are collated by hand into one comparison.', '价格以消息、截图和表格的形式回来，再靠人工整理成一张比价表。')),
        c(l('Order status chased in chats', '订单进度靠聊天群追问'), l('Coordinators answer the same progress questions and compare documents line by line before shipment.', '跟单员反复回答同样的进度问题，出运前逐行核对单证。')),
      ] },
      { type: 'cards', eyebrow: l('10 business domains', '10 大业务域'), title: l('Where AI digital employees can work', 'AI 数字化员工可以覆盖的业务域'), cols: 3, items: domainCards },
      guaranteeBlock,
      reviewDiagram,
      cadenceBlock,
      cadenceDiagram,
    ],
    faqs: publicFaqs,
    related: ['/services/digital-employees/', '/services/quoting-drawing-review/', '/services/procurement-warehousing/', '/services/order-tracking-export-docs/', '/cases/manufacturing-ecommerce-coordination/', '/compare/vs-general-ai/'].map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
    service: { name: l('AI digital employees for manufacturing and industrial trade', '制造与工贸企业 AI 数字化员工'), serviceType: l('FDE AI workflow automation', 'FDE AI 工作流自动化'), audience: l('Manufacturing and industrial-trade companies', '制造与工贸企业') },
  },
  {
    path: '/services/digital-employees/',
    kind: 'service',
    benchmark: true,
    metaTitle: l('AI Digital Employees Across 10 Business Domains | JumpFDE', 'AI 数字化员工：覆盖 10 大业务域｜JumpFDE'),
    metaDesc: l('JumpFDE AI digital employees cover 10 business domains: quoting and drawing review, procurement, warehousing, order tracking, engineering documents, multilingual support, manufacturing and e-commerce coordination, SEO/GEO, export documents and internal collaboration.', 'JumpFDE AI 数字化员工覆盖 10 大业务域：报价审图、采购协同、仓储库存、订单跟单、工程资料与绘图辅助、商务与多语客服、制造与电商协同、海外独立站 SEO/GEO、出口单证与合规、内部管理协作。'),
    eyebrow: l('Manufacturing & industrial trade', '制造与工贸'),
    title: l('AI digital employees across 10 business domains', 'AI 数字化员工：覆盖 10 大业务域'),
    lead: l('Each digital employee focuses on one business domain, shares the same base of company rules, review queues and logs, and is added one domain at a time after the first workflow runs reliably.', '每个数字化员工聚焦一个业务域，共享企业规则、复核队列和日志这套底座，在第一条流程稳定运行后按业务域逐个增加。'),
    chips: [l('10 business domains', '10 大业务域'), l('Start with 1 domain', '先从 1 个业务域开始'), l('Example Benchmark figures', '数字为示例基准')],
    crumbs: [HOME, SVC, { name: l('AI digital employees', 'AI 数字化员工'), path: '/services/digital-employees/' }],
    blocks: [
      { type: 'prose', eyebrow: l('Definition', '定义'), title: l('What is an AI digital employee?', '什么是 AI 数字化员工？'), paragraphs: [
        l('An AI digital employee is not a chat window. It is a workflow embedded in a business role that reads inputs, applies company rules, prepares drafts and hands exceptions to a person. Unlike general AI chat or desktop assistants, it connects to the systems where orders, stock and documents live.', 'AI 数字化员工不是一个聊天窗口，而是嵌入业务岗位的工作流：读取输入，应用企业规则，准备草稿，把异常交给人工。与通用 AI 聊天或桌面助手不同，它连接订单、库存和单证所在的系统。'),
      ] },
      domainsDiagram,
      { type: 'cards', eyebrow: l('10 business domains', '10 大业务域'), title: l('The 10 business domains', '10 大业务域一览'), cols: 3, items: domainCards },
      { type: 'table', eyebrow: l('Shared base', '共享底座'), title: l('What every domain shares', '每个业务域共享什么'), head: [l('Layer', '层次'), l('What it does', '作用')], rows: [
        [l('Inputs', '输入'), l('Documents, spreadsheets, drawings, emails and ERP exports from existing systems', '来自现有系统的单据、表格、图纸、邮件和 ERP 导出数据')],
        [l('Company rules', '企业规则'), l('Price sheets, formulas, field mappings and approval rules maintained by your team', '由你的团队维护的价格表、公式、字段映射和审批规则')],
        [l('Review queue', '复核队列'), l('Exceptions flagged in red and routed to the responsible person', '异常标红并转给负责人')],
        [l('Logs', '日志'), l('Sources, changes and approvers recorded for each automated step', '每个自动步骤记录来源、变更和确认人')],
      ], highlight: 1 },
      reviewDiagram,
      guaranteeBlock,
      cadenceBlock,
    ],
    faqs: publicFaqs,
    related: ['/services/manufacturing-trade/', '/services/quoting-drawing-review/', '/services/procurement-warehousing/', '/services/order-tracking-export-docs/', '/compare/vs-general-ai/'].map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
    service: { name: l('AI digital employees across 10 business domains', 'AI 数字化员工（10 大业务域）'), serviceType: l('FDE AI workflow automation', 'FDE AI 工作流自动化'), audience: l('Manufacturing, industrial-trade, export and e-commerce companies', '制造、工贸、外贸与电商企业') },
  },
];

interface WfSvc { slug: string; name: L; h1: L; metaDesc: L; lead: L; definition: L[]; pains: Card[]; flows: Card[]; diagram: Block; metrics: { value: L; label: L }[]; related: string[]; caseHref: string }
const wfServices: WfSvc[] = [
  {
    slug: 'quoting-drawing-review', name: l('Quoting & drawing review', '报价与审图'),
    h1: l('Quoting and drawing review workflows', '报价与审图工作流'),
    metaDesc: l('AI workflows for quoting and drawing review: extract specs from RFQs and drawings, calculate by company pricing rules, flag unusual items and draft quotations for human approval.', '报价与审图 AI 工作流：从询价和图纸中提取规格，按企业计价规则计算，标红超常规项，生成报价草稿交人工确认。'),
    lead: l('Turn RFQs, spec sheets and drawings into quotation drafts calculated by your own pricing rules, with unusual specs flagged for the salesperson to check.', '把询价、规格表和图纸转成按你自己计价规则计算的报价草稿，超常规规格标红交业务员核对。'),
    definition: [
      l('Quoting and drawing review automation reads incoming RFQs, specification sheets and drawings, extracts sizes, materials, quantities and terms, calculates prices with your price sheets and formulas, and prepares a quotation draft. Items that are unusual, conflicting or unclear are flagged and wait for a person.', '报价与审图自动化会读取收到的询价、规格表和图纸，提取尺寸、材质、数量和条款，用你的价格表和公式计算价格，并生成报价草稿。超常规、有冲突或识别不清的项目会被标红，等待人工处理。'),
    ],
    pains: [
      c(l('Manual table lookups', '人工查表算价'), l('Sales staff look up prices and coefficients by hand for every inquiry.', '业务员每条询价都要手工查价格和系数。')),
      c(l('Drawings read page by page', '图纸逐页翻看'), l('Scanned drawings are checked page by page to count items and read dimensions.', '扫描图纸要逐页核对，清点项目并读取尺寸。')),
      c(l('One change, many sheets', '改一处，抄多表'), l('A changed size means retyping the quote, production sheet and packing list.', '尺寸一改，报价单、生产单和装箱单都要重新抄写。')),
    ],
    flows: [
      c(l('Spec extraction', '规格提取'), l('Extract product, size, material, quantity and terms from RFQs and drawings.', '从询价和图纸中提取产品、尺寸、材质、数量和条款。'), l('Input', '输入')),
      c(l('Rule-based calculation', '按规则计算'), l('Apply your price sheets and formulas, and keep the calculation basis with each line.', '应用你的价格表和公式，每一行都保留计算依据。'), l('Calculate', '计算')),
      c(l('Quote draft and review', '报价草稿与复核'), l('Prepare the quotation draft and flag unusual items for the sales lead to approve.', '生成报价草稿，标红超常规项交销售负责人确认。'), l('Review', '复核')),
    ],
    diagram: quotingDiagram,
    metrics: [{ value: l('25 → 10 min', '25 → 10 分钟'), label: l('Per routine quote, RFQ to draft', '每份常规报价从询价到草稿') }, { value: l('30 / week', '每周 30 份'), label: l('Sample quote volume', '示例报价量') }, { value: l('~7.5 h', '约 7.5 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    related: ['/services/manufacturing-trade/', '/services/digital-employees/', '/cases/quoting-drawing-review/', '/services/b2b/'],
    caseHref: '/cases/quoting-drawing-review/',
  },
  {
    slug: 'procurement-warehousing', name: l('Procurement & warehousing coordination', '采购与仓储协同'),
    h1: l('Procurement and warehousing coordination workflows', '采购与仓储协同工作流'),
    metaDesc: l('AI workflows for procurement and warehousing: summarize material shortages, collate supplier quotes, log stock movements and flag differences for purchasing and warehouse staff.', '采购与仓储协同 AI 工作流：汇总物料缺口，整理供应商回价，记录库存流水，差异标红交采购与仓管确认。'),
    lead: l('Summarize shortages, organize supplier replies into comparison sheets and keep stock movements reconciled, while purchasing and warehouse staff confirm orders and differences.', '汇总缺料，把供应商回价整理成比价表，保持库存流水对账一致，采购下单和差异由采购与仓管确认。'),
    definition: [
      l('Procurement and warehousing coordination connects order demand, stock levels and supplier replies. The workflow summarizes shortages by material, organizes quotes that arrive as messages, screenshots or sheets into one comparison, and logs inbound, outbound and reserved stock so differences are visible.', '采购与仓储协同把订单需求、库存水平和供应商回价连接起来。工作流按物料汇总缺口，把以消息、截图或表格形式到达的回价整理成一张比价表，并记录入库、出库与占用，让差异清晰可见。'),
    ],
    pains: [
      c(l('Shortages found late', '缺料发现得晚'), l('Material gaps are noticed when production or shipment is already waiting.', '等到生产或发货已经在等料时才发现缺口。')),
      c(l('Quotes collated by hand', '回价靠手工整理'), l('Supplier replies in different formats are retyped into one comparison sheet.', '不同格式的供应商回价要重新录入同一张比价表。')),
      c(l('Stock split across warehouses', '多仓库存割裂'), l('Stock in several warehouses and stores is reconciled in separate sheets.', '多个仓库和店铺的库存分散在不同表格里对账。')),
    ],
    flows: [
      c(l('Shortage summary', '缺料汇总'), l('Compare order demand with on-hand and in-transit stock to list shortages.', '对比订单需求与在库、在途库存，列出缺料清单。'), l('Plan', '计划')),
      c(l('Quote collation', '询比价整理'), l('Extract price, quantity and lead time from supplier replies, and flag unclear items.', '从供应商回价中提取单价、数量和交期，模糊项标红。'), l('Compare', '比价')),
      c(l('Stock ledger', '库存流水'), l('Record stock movements and flag differences between records and counts.', '记录库存变动，标出账面与盘点之间的差异。'), l('Reconcile', '对账')),
    ],
    diagram: procurementDiagram,
    metrics: [{ value: l('45 → 15 min', '45 → 15 分钟'), label: l('Per supplier quote comparison', '每次供应商比价整理') }, { value: l('20 / week', '每周 20 次'), label: l('Sample comparison volume', '示例比价次数') }, { value: l('~10 h', '约 10 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    related: ['/services/manufacturing-trade/', '/services/digital-employees/', '/cases/procurement-warehousing/', '/services/cross-border-ecommerce/'],
    caseHref: '/cases/procurement-warehousing/',
  },
  {
    slug: 'order-tracking-export-docs', name: l('Order tracking & export documents', '跟单与出口单证'),
    h1: l('Order tracking and export document workflows', '跟单与出口单证工作流'),
    metaDesc: l('AI workflows for order tracking and export documents: track production and shipping milestones, draft customer progress updates, and cross-check invoices, packing lists and customs data.', '跟单与出口单证 AI 工作流：跟踪生产与出运节点，起草客户进度回复，核对发票、装箱单与报关资料。'),
    lead: l('Track order milestones, prepare progress reply drafts for customers, and cross-check invoices, packing lists and customs data before shipment, with mismatches flagged for the coordinator.', '跟踪订单节点，准备客户进度回复草稿，出运前核对发票、装箱单与报关资料，不一致处标红交给跟单员。'),
    definition: [
      l('Order tracking and export document automation follows each order through production, inspection and shipping, prepares progress updates for customers, and compares export documents field by field. Differences in quantity, weight, description or terms are flagged before documents are finalized.', '跟单与出口单证自动化会跟踪每张订单的生产、验货和出运过程，准备给客户的进度更新，并逐字段比对出口单证。数量、重量、品名或条款的差异会在单证定稿前被标红。'),
    ],
    pains: [
      c(l('Progress asked again and again', '进度被反复询问'), l('Customers ask for order status, and coordinators check several sheets and chats to answer.', '客户询问订单状态，跟单员要查好几张表和聊天记录才能回复。')),
      c(l('Documents compared line by line', '单证逐行比对'), l('Invoices, packing lists and customs data are checked manually before shipment.', '出运前靠人工核对发票、装箱单和报关资料。')),
      c(l('Delays noticed late', '延期发现得晚'), l('A missed milestone is often found only when the customer follows up.', '节点延误常常要等客户追问才被发现。')),
    ],
    flows: [
      c(l('Milestone tracking', '节点跟踪'), l('Collect order, production, inspection and shipping status into one view.', '把订单、生产、验货和出运状态汇总到一个视图。'), l('Track', '跟踪')),
      c(l('Progress reply drafts', '进度回复草稿'), l('Prepare customer updates in the customer language for the coordinator to approve.', '用客户语言准备进度更新，交跟单员确认。'), l('Reply', '回复')),
      c(l('Document cross-check', '单证核对'), l('Compare invoice, packing list and customs fields and flag mismatches.', '比对发票、装箱单和报关字段，标红不一致处。'), l('Check', '核对')),
    ],
    diagram: orderDocsDiagram,
    metrics: [{ value: l('30 → 12 min', '30 → 12 分钟'), label: l('Per export document set check', '每套出口单证核对') }, { value: l('15 / week', '每周 15 套'), label: l('Sample document set volume', '示例单证套数') }, { value: l('~4.5 h', '约 4.5 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    related: ['/services/manufacturing-trade/', '/services/digital-employees/', '/cases/order-tracking-export-docs/', '/services/foreign-trade/'],
    caseHref: '/cases/order-tracking-export-docs/',
  },
];

for (const s of wfServices) {
  const path = '/services/' + s.slug + '/';
  industrialServicePages.push({
    path,
    kind: 'service',
    benchmark: true,
    metaTitle: { en: s.h1.en + ' | JumpFDE', zh: s.h1.zh + '｜JumpFDE' },
    metaDesc: s.metaDesc,
    eyebrow: l('Manufacturing & industrial trade', '制造与工贸'),
    title: s.h1,
    lead: s.lead,
    chips: [l('Keep your ERP', '不换原有 ERP'), l('Exceptions flagged for review', '异常标红转人工'), BENCH],
    crumbs: [HOME, SVC, { name: s.name, path }],
    blocks: [
      { type: 'prose', eyebrow: l('Definition', '定义'), title: l('What this workflow covers', '这条工作流具体做什么'), paragraphs: s.definition },
      s.diagram,
      { type: 'cards', eyebrow: l('Where time goes', '时间花在哪里'), title: l('Typical bottlenecks', '常见瓶颈'), cols: 3, items: s.pains },
      { type: 'cards', eyebrow: l('Workflows', '工作流'), title: l('What the workflow does', '工作流会做什么'), cols: 3, items: s.flows },
      guaranteeBlock,
      cadenceBlock,
      { type: 'metrics', eyebrow: BENCH, title: l('Illustrative effort for a sample week', '示例一周的示意工时'), items: s.metrics, note: benchNote },
    ],
    faqs: publicFaqs,
    related: s.related.map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
    service: { name: s.name, serviceType: l('FDE AI workflow automation', 'FDE AI 工作流自动化'), audience: l('Manufacturing and industrial-trade companies', '制造与工贸企业') },
  });
}

// ---------------- CASES ----------------
interface IndCase { slug: string; name: L; audience: L; summary: L; before: L[]; after: L[]; workflow: { title: L; body: L }[]; diagram: Block; table: L[][]; metrics: { value: L; label: L }[]; acceptance: L[]; related: string[] }
const indCases: IndCase[] = [
  {
    slug: 'quoting-drawing-review', name: l('Quoting and drawing review', '报价与审图'), audience: l('Manufacturing sales and quoting team', '制造企业销售与报价团队'),
    summary: l('RFQs and drawings are read, specs extracted and prices calculated by company rules, producing a quote draft with unusual items flagged for review.', '读取询价与图纸，提取规格并按企业规则计算价格，生成报价草稿，超常规项标红待复核。'),
    before: [l('Sales staff look up prices and coefficients by hand.', '业务员手工查价格和系数。'), l('Scanned drawings are read page by page.', '扫描图纸逐页翻看。'), l('A changed size means retyping several sheets.', '尺寸一改就要重抄好几张表。')],
    workflow: [
      { title: l('Collect', '收集'), body: l('RFQs, spec sheets and drawings arrive in one queue.', '询价、规格表和图纸进入同一个队列。') },
      { title: l('Extract', '提取'), body: l('Sizes, materials, quantities and terms are extracted.', '提取尺寸、材质、数量和条款。') },
      { title: l('Calculate', '计算'), body: l('Prices are calculated with company price sheets and formulas.', '按企业价格表和公式计算价格。') },
      { title: l('Review', '复核'), body: l('Unusual items are flagged and the sales lead approves the quote draft.', '超常规项标红，销售负责人确认报价草稿。') },
    ],
    after: [l('Quote drafts start from extracted specs and calculated lines.', '报价草稿从提取好的规格和计算好的明细开始。'), l('Unusual specs are visible in a review queue.', '超常规规格在复核队列中清晰可见。'), l('Each line keeps its calculation basis.', '每一行都保留计算依据。')],
    diagram: quotingDiagram,
    table: [[l('Routine quote, RFQ to draft', '常规报价，从询价到草稿'), l('25 min', '25 分钟'), l('10 min incl. review', '10 分钟（含复核）')], [l('Quotes per week (sample)', '每周报价量（示例）'), l('30', '30 份'), l('30', '30 份')], [l('Weekly hours on quoting (sample)', '每周报价工时（示例）'), l('12.5 h', '12.5 小时'), l('5 h', '5 小时')]],
    metrics: [{ value: l('25 → 10 min', '25 → 10 分钟'), label: l('Per routine quote', '每份常规报价') }, { value: l('30 / week', '每周 30 份'), label: l('Sample quote volume', '示例报价量') }, { value: l('~7.5 h', '约 7.5 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Calculated prices match manual calculation on the agreed sample set', '在约定样例集上，计算结果与人工计算一致'), l('Unusual specs are flagged rather than priced silently', '超常规规格被标红，而不是被静默计价'), l('No quote is sent without sales lead approval', '未经销售负责人确认不发送任何报价')],
    related: ['/services/quoting-drawing-review/', '/services/manufacturing-trade/', '/services/digital-employees/'],
  },
  {
    slug: 'procurement-warehousing', name: l('Procurement and warehousing coordination', '采购与仓储协同'), audience: l('Purchasing and warehouse team', '采购与仓储团队'),
    summary: l('Shortages are summarized from orders and stock, supplier replies are collated into comparison sheets, and stock differences are flagged for staff.', '根据订单和库存汇总缺料，把供应商回价整理成比价表，库存差异标红交人工确认。'),
    before: [l('Shortages are noticed when production is waiting.', '等到生产等料时才发现缺料。'), l('Supplier replies in different formats are retyped.', '不同格式的供应商回价要重新录入。'), l('Stock across warehouses is reconciled in separate sheets.', '多仓库存在不同表格里分别对账。')],
    workflow: [
      { title: l('Summarize', '汇总'), body: l('Order demand is compared with on-hand and in-transit stock.', '对比订单需求与在库、在途库存。') },
      { title: l('Collate', '整理'), body: l('Supplier replies are organized into one comparison sheet.', '供应商回价整理成一张比价表。') },
      { title: l('Reconcile', '对账'), body: l('Stock movements are logged and differences flagged.', '记录库存变动并标出差异。') },
      { title: l('Approve', '确认'), body: l('Purchasing confirms orders and warehouse staff confirm differences.', '采购确认下单，仓管确认差异。') },
    ],
    after: [l('Shortages are listed before production waits.', '缺料在生产等料之前就被列出。'), l('Supplier quotes sit side by side with unclear items flagged.', '供应商报价并排呈现，模糊项标红。'), l('Stock differences are visible with source records.', '库存差异连同来源记录清晰可见。')],
    diagram: procurementDiagram,
    table: [[l('Supplier quote comparison', '供应商比价整理'), l('45 min', '45 分钟'), l('15 min incl. review', '15 分钟（含复核）')], [l('Comparisons per week (sample)', '每周比价次数（示例）'), l('20', '20 次'), l('20', '20 次')], [l('Weekly hours on collation (sample)', '每周整理工时（示例）'), l('15 h', '15 小时'), l('5 h', '5 小时')]],
    metrics: [{ value: l('45 → 15 min', '45 → 15 分钟'), label: l('Per supplier quote comparison', '每次供应商比价整理') }, { value: l('20 / week', '每周 20 次'), label: l('Sample comparison volume', '示例比价次数') }, { value: l('~10 h', '约 10 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Shortage list matches manual calculation on the sample set', '样例集上的缺料清单与人工计算一致'), l('No purchase order is placed without purchasing approval', '未经采购确认不下任何采购单'), l('Stock differences are flagged with source records', '库存差异连同来源记录一起标出')],
    related: ['/services/procurement-warehousing/', '/services/manufacturing-trade/', '/services/digital-employees/'],
  },
  {
    slug: 'order-tracking-export-docs', name: l('Order tracking and export documents', '跟单与出口单证'), audience: l('Order coordination and export documentation team', '跟单与出口单证团队'),
    summary: l('Order milestones are tracked, customer progress drafts are prepared, and invoices, packing lists and customs data are cross-checked before shipment.', '跟踪订单节点，准备客户进度草稿，出运前核对发票、装箱单与报关资料。'),
    before: [l('Coordinators check several sheets and chats to answer status questions.', '跟单员要查好几张表和聊天记录才能回答进度问题。'), l('Export documents are compared line by line.', '出口单证靠逐行比对。'), l('Delays are found when the customer follows up.', '客户追问时才发现延期。')],
    workflow: [
      { title: l('Track', '跟踪'), body: l('Order, production, inspection and shipping status are collected.', '收集订单、生产、验货和出运状态。') },
      { title: l('Draft', '起草'), body: l('Progress updates are drafted in the customer language.', '用客户语言起草进度更新。') },
      { title: l('Cross-check', '核对'), body: l('Invoice, packing list and customs fields are compared.', '比对发票、装箱单和报关字段。') },
      { title: l('Approve', '确认'), body: l('The coordinator approves replies and documents.', '跟单员确认回复和单证。') },
    ],
    after: [l('Milestones and delay risks are visible in one view.', '节点和延期风险在一个视图中可见。'), l('Progress replies start from a prepared draft.', '进度回复从准备好的草稿开始。'), l('Document mismatches are flagged before shipment.', '单证不一致在出运前被标红。')],
    diagram: orderDocsDiagram,
    table: [[l('Export document set check', '出口单证核对'), l('30 min', '30 分钟'), l('12 min incl. review', '12 分钟（含复核）')], [l('Document sets per week (sample)', '每周单证套数（示例）'), l('15', '15 套'), l('15', '15 套')], [l('Weekly hours on checks (sample)', '每周核对工时（示例）'), l('7.5 h', '7.5 小时'), l('3 h', '3 小时')]],
    metrics: [{ value: l('30 → 12 min', '30 → 12 分钟'), label: l('Per export document set check', '每套出口单证核对') }, { value: l('15 / week', '每周 15 套'), label: l('Sample document set volume', '示例单证套数') }, { value: l('~4.5 h', '约 4.5 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Mismatches in the sample document sets are all flagged', '样例单证中的不一致全部被标出'), l('No customer update is sent without coordinator approval', '未经跟单员确认不发送任何客户更新'), l('Milestone list and check rules handed over', '交接节点清单和核对规则')],
    related: ['/services/order-tracking-export-docs/', '/services/foreign-trade/', '/services/manufacturing-trade/'],
  },
  {
    slug: 'manufacturing-ecommerce-coordination', name: l('Manufacturing and omnichannel e-commerce coordination', '制造与全渠道电商协同'), audience: l('Factory with its own online stores', '自有工厂并运营线上店铺的企业'),
    summary: l('Factory output, store orders across channels and shared inventory are aligned, and mismatches between production and online stock are flagged.', '对齐工厂产出、各渠道店铺订单与共用库存，生产与线上库存不一致时标红。'),
    before: [l('Production plans and store orders are tracked in separate systems.', '生产计划和店铺订单在不同系统里分别跟踪。'), l('Shared inventory is reconciled by hand across channels.', '共用库存靠人工跨渠道对账。'), l('Stockouts or overselling are found after orders arrive.', '缺货或超卖往往在订单进来后才发现。')],
    workflow: [
      { title: l('Collect', '收集'), body: l('Production output, store orders and stock exports are collected.', '收集生产产出、店铺订单和库存导出数据。') },
      { title: l('Align', '对齐'), body: l('Available stock is calculated from on-hand, in-transit, reserved and safety stock.', '按在库、在途、占用和安全库存计算可售库存。') },
      { title: l('Flag', '标红'), body: l('Mismatches and low-stock risks are flagged for operations.', '不一致和低库存风险标红提醒运营。') },
      { title: l('Report', '汇报'), body: l('A daily summary is prepared for production and e-commerce leads.', '为生产和电商负责人准备每日摘要。') },
    ],
    after: [l('Production and e-commerce see the same stock numbers.', '生产和电商看到同一套库存数字。'), l('Low-stock and mismatch risks are flagged early.', '低库存和不一致风险被提前标出。'), l('Daily summaries replace manual reconciliation.', '每日摘要替代人工对账。')],
    diagram: domainsDiagram,
    table: [[l('Daily cross-channel stock reconciliation', '每日跨渠道库存对账'), l('60 min', '60 分钟'), l('20 min incl. review', '20 分钟（含复核）')], [l('Working days per week (sample)', '每周工作日（示例）'), l('6', '6 天'), l('6', '6 天')], [l('Weekly hours on reconciliation (sample)', '每周对账工时（示例）'), l('6 h', '6 小时'), l('2 h', '2 小时')]],
    metrics: [{ value: l('60 → 20 min', '60 → 20 分钟'), label: l('Daily cross-channel stock reconciliation', '每日跨渠道库存对账') }, { value: l('6 days', '6 天'), label: l('Sample working days per week', '示例每周工作日') }, { value: l('~4 h', '约 4 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Available stock matches manual reconciliation on the sample days', '样例日期的可售库存与人工对账一致'), l('No stock or listing change is made without approval', '未经确认不修改任何库存或商品信息'), l('Reconciliation rules and daily summary template handed over', '交接对账规则和每日摘要模板')],
    related: ['/services/manufacturing-trade/', '/services/cross-border-ecommerce/', '/services/digital-employees/'],
  },
];

export const industrialCasePages: PageDef[] = indCases.map((cs) => {
  const path = '/cases/' + cs.slug + '/';
  return {
    path,
    kind: 'case',
    benchmark: true,
    metaTitle: { en: cs.name.en + ' — Example Benchmark | JumpFDE', zh: cs.name.zh + '｜示例基准｜JumpFDE' },
    metaDesc: { en: 'Example Benchmark scenario: ' + cs.summary.en + ' Illustrative figures, not a client case study.', zh: '示例基准场景：' + cs.summary.zh + '数字为示意，不是客户案例。' },
    eyebrow: { en: 'Example Benchmark · ' + cs.audience.en, zh: '示例基准 · ' + cs.audience.zh },
    title: cs.name,
    lead: cs.summary,
    chips: [BENCH, l('No client names or logos', '不含客户名称或标识'), cs.audience],
    crumbs: [HOME, CASES, { name: cs.name, path }],
    blocks: [
      { type: 'prose', eyebrow: BENCH, title: l('About this scenario', '关于这个场景'), paragraphs: [l('Example Benchmark: this scenario is an illustrative composite built from typical manufacturing and industrial-trade workflows. It is not a client case study, and the figures are planning estimates, not measured results.', '示例基准：这个场景是根据典型制造与工贸工作流整理的示意组合，不是客户案例；数字为规划估算，并非实测结果。')] },
      cs.diagram,
      { type: 'cards', eyebrow: l('Before', '改造前'), title: l('Pain points: how the work is usually done', '痛点：通常的做法'), cols: 3, items: cs.before.map((b, i) => ({ kicker: { en: 'Before 0' + (i + 1), zh: '改造前 0' + (i + 1) }, title: b, body: l('', '') })) },
      { type: 'steps', eyebrow: l('Solution', '方案'), title: l('How the workflow runs', '工作流如何运转'), items: cs.workflow },
      { type: 'cards', eyebrow: l('After', '改造后'), title: l('What changes for the team', '团队的变化'), cols: 3, items: cs.after.map((b, i) => ({ kicker: { en: 'After 0' + (i + 1), zh: '改造后 0' + (i + 1) }, title: b, body: l('', '') })) },
      { type: 'table', eyebrow: BENCH, title: l('Example Benchmark: before vs after', '示例成效对照表（示例基准）：改造前 vs 改造后'), head: [l('Item', '项目'), l('Before', '改造前'), l('After (with review)', '改造后（含复核）')], rows: cs.table, highlight: 2, note: benchNote },
      { type: 'metrics', eyebrow: BENCH, title: l('Illustrative effort', '示意工时'), items: cs.metrics, note: benchNote },
      { type: 'checklist', eyebrow: l('Acceptance', '验收'), title: l('Example acceptance criteria', '示例验收标准'), items: cs.acceptance },
    ],
    faqs: [
      { q: l('Is this a real client project?', '这是真实客户项目吗？'), a: l('No. It is an Example Benchmark scenario that shows how a workflow could be designed and measured. Real results depend on your process, data and volume, and are checked on your samples in a 1–2 week real-sample demo.', '不是。这是示例基准场景，用来展示工作流可以如何设计和衡量。真实结果取决于你的流程、数据和单量，会在 1–2 周的真样本 Demo 中用你的样本验证。') },
      ...publicFaqs.slice(0, 3),
    ],
    related: [...cs.related, '/cases/'].map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
  } satisfies PageDef;
});

export const industrialCaseCards: Card[] = indCases.map((cs) => ({ kicker: { en: 'Example Benchmark · ' + cs.audience.en, zh: '示例基准 · ' + cs.audience.zh }, title: cs.name, body: cs.summary, href: '/cases/' + cs.slug + '/', footer: l('View scenario ↗', '查看场景 ↗') }));

// ---------------- COMPARE ----------------
export const generalAiCompare: PageDef = {
  path: '/compare/vs-general-ai/',
  kind: 'compare',
  metaTitle: l('JumpFDE vs General AI Chat & Desktop Assistants | JumpFDE Compare', 'JumpFDE 与通用 AI 聊天 / 桌面助手对比｜JumpFDE'),
  metaDesc: l('Compare general AI chat such as ChatGPT or Doubao and desktop assistants with JumpFDE custom enterprise workflows: connection to ERP and orders, company rules, exception review, logs and handover.', '对比 ChatGPT、豆包等通用 AI 聊天和桌面助手与 JumpFDE 企业级定制工作流：与 ERP 和订单的连接、企业规则、异常复核、日志和交接。'),
  eyebrow: l('Compare', '对比'),
  title: l('JumpFDE vs general AI chat and desktop assistants', 'JumpFDE 与通用 AI 聊天 / 桌面助手'),
  lead: l('General AI chat tools and desktop assistants are useful for writing, research and personal tasks. A custom enterprise workflow fits when the work runs through orders, stock, quotes and documents inside business systems.', '通用 AI 聊天工具和桌面助手适合写作、查资料和个人任务。当工作要经过业务系统里的订单、库存、报价和单证时，企业级定制工作流更合适。'),
  chips: [l('Side-by-side comparison', '并排对比'), l('EN / 中文', '中英双语')],
  crumbs: [HOME, { name: l('Compare', '对比'), path: '/compare/' }, { name: l('vs general AI chat & desktop assistants', '与通用 AI 聊天 / 桌面助手'), path: '/compare/vs-general-ai/' }],
  blocks: [
    { type: 'prose', eyebrow: l('Summary', '概要'), title: l('The short answer', '简短回答'), paragraphs: [l('General AI chat answers one prompt at a time and desktop assistants help with tasks on one computer. JumpFDE builds workflows that connect to your ERP, spreadsheets and email, calculate by your company rules, flag exceptions for a person, and are handed over with source code and documentation. Many teams use both: general tools for personal work, custom workflows for business processes.', '通用 AI 聊天一次回答一个提问，桌面助手帮助处理一台电脑上的任务。JumpFDE 搭建的工作流连接你的 ERP、表格和邮箱，按企业规则计算，把异常标红交给人工，并连同源码和文档一起交接。很多团队两者并用：通用工具处理个人工作，定制工作流负责业务流程。')] },
    diagram('general-ai-vs-workflow',
      l('Workflow diagram comparing general AI chat, desktop assistants and JumpFDE custom enterprise workflows', '通用 AI 聊天、桌面助手与 JumpFDE 企业级定制工作流对比流程示意图'),
      l('Workflow Diagram: general AI chat and desktop assistants for personal tasks; custom enterprise workflows for processes inside business systems.', '流程示意图：通用 AI 聊天和桌面助手适合个人任务；企业级定制工作流负责业务系统里的流程。'),
      [1200, 600], l('Three kinds of AI tools compared', '三类 AI 工具对比')),
    { type: 'table', eyebrow: l('Comparison', '对比'), title: l('General AI chat, desktop assistants and JumpFDE', '通用 AI 聊天、桌面助手与 JumpFDE'), head: [l('Dimension', '维度'), l('General AI chat', '通用 AI 聊天'), l('Desktop assistants', '桌面助手'), l('JumpFDE', 'JumpFDE')], rows: [
      [l('Best for', '最适合'), l('Writing, research, brainstorming', '写作、查资料、头脑风暴'), l('Personal file and desktop tasks', '个人文件与桌面任务'), l('Repeatable business workflows', '可重复的业务流程')],
      [l('Connection to systems', '与系统的连接'), l('Usually copy and paste', '通常靠复制粘贴'), l('Mainly local files and apps', '主要是本地文件和应用'), l('Connects ERP, sheets, email and stores', '连接 ERP、表格、邮箱和店铺')],
      [l('Company rules', '企业规则'), l('Depends on each prompt', '取决于每次提问'), l('Depends on each task setup', '取决于每次任务设置'), l('Stored as maintained rules and price sheets', '沉淀为可维护的规则和价格表')],
      [l('Exception handling', '异常处理'), l('Depends on the user noticing', '取决于使用者是否发现'), l('Depends on the user noticing', '取决于使用者是否发现'), l('Flagged and routed to a review queue', '标红并进入复核队列')],
      [l('Team use and logs', '团队使用与日志'), l('Mostly individual conversations', '多为个人对话'), l('Mostly individual use', '多为个人使用'), l('Shared queues, roles and audit logs', '共享队列、角色和审计日志')],
      [l('Time to evaluate', '评估周期'), l('Minutes to try', '几分钟即可试用'), l('Minutes to install', '几分钟即可安装'), l('1–2 weeks for a real-sample demo', '1–2 周完成真样本 Demo')],
    ], highlight: 3 },
    { type: 'cards', eyebrow: l('Fit', '适合情况'), title: l('Which option fits', '哪种选择更合适'), cols: 2, items: [
      { kicker: l('Choose JumpFDE when', '适合选择 JumpFDE'), title: l('JumpFDE fits when', 'JumpFDE 适合'), body: l('The work repeats every day across systems; results must follow company rules; exceptions need a named reviewer; and the team needs logs and handover.', '工作每天跨系统重复发生；结果必须符合企业规则；异常需要指定复核人；团队需要日志和交接。') },
      { kicker: l('Consider general AI when', '适合考虑通用 AI'), title: l('General AI chat or desktop assistants', '通用 AI 聊天或桌面助手'), body: l('The task is occasional, personal and low-risk, such as drafting text, summarizing a document or organizing files on one computer.', '任务偶发、偏个人且风险低，比如起草文字、总结一份文档或整理一台电脑上的文件。') },
    ] },
  ],
  faqs: [
    { q: l('Can we keep using general AI chat alongside JumpFDE?', '用了 JumpFDE 还能继续用通用 AI 聊天吗？'), a: l('Yes. General AI chat and desktop assistants remain useful for personal writing and research, while custom workflows handle repeatable processes that touch orders, stock and documents.', '可以。通用 AI 聊天和桌面助手仍然适合个人写作和查资料，定制工作流则负责涉及订单、库存和单证的重复流程。') },
    ...publicFaqs.slice(0, 3),
  ],
  related: ['/compare/', '/compare/vs-general-saas/', '/services/digital-employees/', '/services/manufacturing-trade/'].map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
};

export const industrialDiagrams = { domainsDiagram, cadenceDiagram, reviewDiagram, quotingDiagram, procurementDiagram, orderDocsDiagram };
