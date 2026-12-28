import type { L, PageDef, Card, QA, Block } from './types';

const l = (en: string, zh: string): L => ({ en, zh });
const c = (title: L, body: L, kicker?: L): Card => ({ title, body, kicker });

const HOME = { name: l('Home', '首页'), path: '/' };
const SVC = { name: l('Services', '改造服务'), path: '/services/' };
const SOC = { name: l('Social automation', '社媒自动化'), path: '/services/social/' };

interface SvcInput {
  slug: string;
  group: 'hub' | 'audience' | 'business' | 'social-hub' | 'platform' | 'general';
  name: L;
  card: L;
  metaTitle: L;
  metaDesc: L;
  h1: L;
  lead: L;
  definition: L;
  pains: Card[];
  flows: Card[];
  inputs: L[];
  outputs: L[];
  review: L[];
  metrics: { value: L; label: L }[];
  faqs: QA[];
  related: string[];
  audience?: L;
}

const joinL = (xs: L[]): L => ({ en: xs.map((x) => x.en).join(' · '), zh: xs.map((x) => x.zh).join(' · ') });

const delivery: Block = {
  type: 'steps',
  eyebrow: l('Delivery', '交付方式'),
  title: l('From one workflow to a handover your team owns', '从一条流程开始，交付到团队可以自己接手'),
  items: [
    { title: l('Map the current process', '梳理现有流程'), body: l('Walk through the real steps, tools, owners and weekly volume, and agree which step is worth automating first.', '一起过一遍真实步骤、使用的工具、负责人和每周单量，确定最先值得自动化的环节。') },
    { title: l('Build the pilot', '搭建试点'), body: l('Connect the existing sheets, CRM, inbox or store backend, and add an exception queue so uncertain items wait for a person.', '接入现有表格、CRM、邮箱或店铺后台，并设置异常队列，不确定的条目留给人工处理。') },
    { title: l('Review with the team', '与团队一起复核'), body: l('Run real items side by side with the current process, tune prompts and review rules, and record acceptance results.', '用真实条目与现有流程并行运行，调整提示词和复核规则，并记录验收结果。') },
    { title: l('Hand over', '交接'), body: l('Deliver source, configuration, runbooks and review guidelines so the workflow keeps running without depending on one person.', '交付源码、配置、运行手册和复核规范，让流程不依赖某一个人也能持续运转。') },
  ],
};

const handover: Block = {
  type: 'checklist',
  eyebrow: l('Handover', '交接'),
  title: l('What you receive at acceptance', '验收时你会拿到什么'),
  items: [
    l('Source code and configuration in your own repository or workspace', '放在你自己仓库或工作区里的源码与配置'),
    l('A runbook covering daily operation, exceptions and rollback', '覆盖日常运行、异常处理和回滚的运行手册'),
    l('Review guidelines that say which outputs need a person to approve', '写明哪些输出必须由人工确认的复核规范'),
    l('Acceptance record with the sample items used for testing', '附带测试样例条目的验收记录'),
  ],
};

const benchNote = l('Example Benchmark: illustrative planning figures based on a sample weekly volume, not measured client results. Use the calculator on the homepage with your own numbers.', '示例基准：基于假设每周单量的规划示意数字，并非客户实测结果。请用首页试算器代入你自己的数据。');

function eyebrowFor(g: SvcInput['group']): L {
  switch (g) {
    case 'hub': return l('Automation services', '改造服务');
    case 'audience': return l('By audience', '按受众');
    case 'business': return l('By business type', '按业务类型');
    case 'social-hub': return l('Social automation', '社媒自动化');
    case 'platform': return l('Social platform', '社媒平台');
    default: return l('General service', '通用服务');
  }
}

function toPage(s: SvcInput): PageDef {
  const path = s.slug ? '/services/' + s.slug + '/' : '/services/';
  const crumbs = [HOME];
  if (s.group !== 'hub') crumbs.push(SVC);
  if (s.group === 'platform') crumbs.push(SOC);
  if (s.group !== 'hub') crumbs.push({ name: s.name, path });
  const blocks: Block[] = [
    { type: 'prose', eyebrow: l('Definition', '定义'), title: l('What this service covers', '这项服务具体做什么'), paragraphs: [s.definition] },
    { type: 'cards', eyebrow: l('Where time goes', '时间花在哪里'), title: l('Typical bottlenecks', '常见瓶颈'), cols: 3, items: s.pains },
    { type: 'cards', eyebrow: l('Workflows', '工作流'), title: l('Workflows we usually build first', '通常优先搭建的工作流'), cols: 3, items: s.flows },
    {
      type: 'table',
      eyebrow: l('Human in the loop', '人工复核'),
      title: l('Inputs, outputs and review points', '输入、输出与复核节点'),
      head: [l('Stage', '环节'), l('What happens', '具体内容')],
      rows: [
        [l('Inputs', '输入'), joinL(s.inputs)],
        [l('Outputs', '输出'), joinL(s.outputs)],
        [l('Human review', '人工复核'), joinL(s.review)],
      ],
      highlight: 1,
    },
    delivery,
    { type: 'metrics', eyebrow: l('Example benchmark', '示例基准'), title: l('Illustrative effort for a sample week', '示例一周的示意工时'), items: s.metrics, note: benchNote },
    handover,
  ];
  return {
    path,
    kind: s.group === 'hub' || s.group === 'social-hub' ? 'hub' : 'service',
    metaTitle: s.metaTitle,
    metaDesc: s.metaDesc,
    eyebrow: eyebrowFor(s.group),
    title: s.h1,
    lead: s.lead,
    chips: [l('Human-in-the-loop review', '默认人工复核'), l('Full handover', '完整交接'), l('EN / 中文', '中英双语')],
    crumbs,
    blocks,
    faqs: s.faqs,
    related: s.related.map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
    service: s.group === 'hub' || s.group === 'social-hub' ? undefined : { name: s.name, serviceType: l('FDE AI workflow automation', 'FDE AI 工作流自动化'), audience: s.audience },
    benchmark: true,
  };
}

const commonFaq = (who: L): QA[] => [
  { q: l('Do we need to replace our current tools?', '需要更换现有工具吗？'), a: l('No. The workflow is built around the tools you already use, such as email, spreadsheets, CRM, store backends or messaging apps, and connects them instead of replacing them.', '不需要。工作流围绕你已经在用的工具搭建，比如邮箱、表格、CRM、店铺后台或即时通讯工具，重点是把它们连接起来，而不是替换。') },
  { q: l('Will AI send messages or publish content on its own?', 'AI 会自己发消息或发布内容吗？'), a: l('Only if you decide so. By default, customer-facing replies, quotes and posts are drafted by the workflow and approved by a person before they go out.', '只有在你决定这样做时才会。默认情况下，面向客户的回复、报价和发布内容都由工作流起草，经人工确认后再发出。') },
  { q: l('How long does a first pilot take for ' + who.en + '?', who.zh + '的第一个试点要多久？'), a: l('A focused pilot on one workflow usually takes 2–4 weeks, including mapping, building, side-by-side review and handover. Larger end-to-end deliveries take about 3–6 weeks.', '聚焦一条工作流的试点通常需要 2–4 周，包括梳理、搭建、并行复核和交接。更大范围的端到端交付大约需要 3–6 周。') },
  { q: l('Who owns the result?', '交付成果归谁？'), a: l('You do. Source, configuration and documentation are handed over so your team can run, adjust and extend the workflow.', '归你。源码、配置和文档都会交接，你的团队可以自己运行、调整和扩展工作流。') },
];

const inputs: SvcInput[] = [];

// ---------------- HUB ----------------
inputs.push({
  slug: '', group: 'hub',
  name: l('Automation services', '改造服务'),
  card: l('All audiences, business types and social platforms in one map.', '一张图看清所有受众、业务类型与社媒平台。'),
  metaTitle: l('AI Automation Services for Export, Cross-Border & Agencies | JumpFDE', 'AI 改造服务：外贸、跨境电商、代运营与社媒自动化｜JumpFDE'),
  metaDesc: l('JumpFDE automation services by audience, business type and social platform: exporters, cross-border e-commerce, agencies, B2B, B2C, personal IP, seven social platforms and internal AI collaboration.', 'JumpFDE 改造服务按受众、业务类型和社媒平台划分：外贸公司、跨境电商、代运营、B2B、B2C、个人与团队 IP、七大社媒平台和公司内部 AI 协作。'),
  h1: l('AI transformation services, organized by who you are and where you work', '按你是谁、在哪里运营，找到对应的 AI 改造服务'),
  lead: l('Every service starts from one repetitive workflow, keeps a person in the review loop, and ends with a handover your team can run. Choose an audience, a business type or a social platform to see the workflows that fit.', '每项服务都从一条重复流程开始，保留人工复核，最后交接给你的团队自己运行。选择受众、业务类型或社媒平台，查看适合的工作流。'),
  definition: l('JumpFDE automation services are forward-deployed AI workflow builds for export and trading companies, cross-border e-commerce teams, domestic e-commerce agencies, B2B and B2C businesses, personal and team IP operators, social media teams on seven platforms, and companies that want internal AI collaboration. Each build connects existing tools, drafts routine work with AI, routes uncertain items to a person, and hands over source and documentation.', 'JumpFDE 改造服务是面向外贸与贸易公司、跨境电商团队、国内电商代运营、B2B 与 B2C 企业、个人与团队 IP 运营者、七大平台社媒团队，以及希望做内部 AI 协作的公司的前置部署式 AI 工作流搭建。每次搭建都会连接现有工具，用 AI 起草常规工作，把不确定的条目交给人工，并交接源码与文档。'),
  pains: [], flows: [], inputs: [], outputs: [], review: [], metrics: [], faqs: [], related: [],
});

inputs.push({
  slug: 'foreign-trade', group: 'audience',
  name: l('Exporters & trading companies', '外贸公司'),
  card: l('Inquiry triage, quotation drafts, follow-ups and CRM handoff for export sales teams.', '外贸销售团队的询盘分拣、报价草稿、跟进提醒与 CRM 交接。'),
  metaTitle: l('AI Automation for Exporters & Trading Companies | JumpFDE', '外贸公司 AI 改造：询盘、报价与跟进自动化｜JumpFDE'),
  metaDesc: l('Forward-deployed AI workflows for export sales teams: inquiry triage, quotation drafts, follow-up reminders, sample tracking and CRM handoff with human review.', '面向外贸销售团队的前置部署式 AI 工作流：询盘分拣、报价草稿、跟进提醒、样品跟踪与 CRM 交接，全程保留人工复核。'),
  h1: l('AI workflows for exporters and trading companies', '外贸公司的 AI 工作流改造'),
  lead: l('Export sales teams lose hours sorting inquiries, copying details into CRM and chasing follow-ups across time zones. JumpFDE builds workflows that prepare this work and leave the decisions with your salespeople.', '外贸销售团队每天花大量时间分拣询盘、把信息复制进 CRM、跨时区追跟进。JumpFDE 搭建的工作流负责准备这些工作，决策仍由你的业务员来做。'),
  definition: l('AI transformation for exporters and trading companies means connecting inquiry channels, spreadsheets and CRM so that incoming inquiries are classified, summarized and matched with product and pricing context, quotation drafts are prepared for review, and follow-up tasks are scheduled automatically. Sales staff approve every customer-facing message.', '外贸公司的 AI 改造，是把询盘渠道、表格和 CRM 连接起来：新询盘自动分类、摘要并匹配产品和价格背景，报价草稿准备好后交给人工审核，跟进任务自动排期。每一条面向客户的消息都由业务员确认。'),
  pains: [
    c(l('Inquiries arrive everywhere', '询盘来自各个渠道'), l('Email, website forms, marketplaces and messaging apps each hold part of the conversation, so details are copied by hand.', '邮件、官网表单、平台和即时通讯各存一部分对话，信息只能手工复制。')),
    c(l('Quotations are rebuilt each time', '每次报价都要重新整理'), l('Specs, MOQ, Incoterms and price tiers are looked up again for every buyer.', '每个买家都要重新查规格、起订量、贸易术语和价格阶梯。')),
    c(l('Follow-ups slip', '跟进容易漏掉'), l('Without reminders tied to the CRM stage, warm buyers go quiet and nobody notices.', '没有和 CRM 阶段绑定的提醒，有意向的买家沉默了也没人发现。')),
  ],
  flows: [
    c(l('Inquiry triage and CRM handoff', '询盘分拣与 CRM 交接'), l('Classify new inquiries by product, country and intent, extract key fields, and create or update the CRM record with a suggested next step.', '按产品、国家和意向给新询盘分类，提取关键字段，创建或更新 CRM 记录并给出建议的下一步。'), l('Sales', '销售')),
    c(l('Quotation draft assistant', '报价草稿助手'), l('Pull specs and price tiers from your price sheet and draft a quotation for the salesperson to check before sending.', '从价格表读取规格和价格阶梯，生成报价草稿，由业务员核对后再发送。'), l('Quoting', '报价')),
    c(l('Follow-up and sample tracker', '跟进与样品跟踪'), l('Track sample shipments and last contact dates, and prepare follow-up drafts when a deal has been idle too long.', '跟踪样品寄送和最近联系日期，商机闲置过久时准备好跟进草稿。'), l('Pipeline', '商机')),
  ],
  inputs: [l('Inquiry emails and form submissions', '询盘邮件与表单'), l('Product and price sheets', '产品与价格表'), l('CRM records', 'CRM 记录')],
  outputs: [l('Classified inquiry summaries', '分类后的询盘摘要'), l('Quotation drafts', '报价草稿'), l('Follow-up tasks and drafts', '跟进任务与草稿')],
  review: [l('Salesperson approves every reply and quote', '每条回复和报价由业务员确认'), l('Low-confidence classifications go to an exception queue', '低置信度分类进入异常队列')],
  metrics: [
    { value: l('18 → 8 min', '18 → 8 分钟'), label: l('Handling one inquiry from receipt to CRM entry', '一条询盘从收到到录入 CRM 的处理时间') },
    { value: l('40 / week', '每周 40 条'), label: l('Sample inquiry volume used for this estimate', '用于估算的示例询盘量') },
    { value: l('~6.7 h', '约 6.7 小时'), label: l('Illustrative weekly hours returned to the sales team', '示意每周可还给销售团队的工时') },
  ],
  faqs: commonFaq(l('exporters', '外贸公司')),
  related: ['/services/b2b/', '/cases/', '/workflows/inquiry-crm-handoff/', '/compare/'],
  audience: l('Export and trading companies', '外贸与贸易公司'),
});

inputs.push({
  slug: 'cross-border-ecommerce', group: 'audience',
  name: l('Cross-border e-commerce', '跨境电商公司'),
  card: l('Listing preparation, product research, customer messages and operations reporting for cross-border stores.', '跨境店铺的上架准备、选品调研、客户消息与运营报表。'),
  metaTitle: l('AI Automation for Cross-Border E-Commerce Teams | JumpFDE', '跨境电商公司 AI 改造：上架、客服与运营自动化｜JumpFDE'),
  metaDesc: l('AI workflows for cross-border e-commerce: SKU listing preparation, product research summaries, customer message drafts, inventory exceptions and weekly operations reports.', '跨境电商 AI 工作流：SKU 上架准备、选品调研摘要、客户消息草稿、库存异常提醒与每周运营报表。'),
  h1: l('AI workflows for cross-border e-commerce companies', '跨境电商公司的 AI 工作流改造'),
  lead: l('Cross-border teams juggle listings, customer messages, inventory and ads across several marketplaces. JumpFDE connects those backends and prepares the routine work for operators to review.', '跨境团队要在多个平台之间同时处理上架、客户消息、库存和广告。JumpFDE 把这些后台连接起来，把常规工作准备好，交给运营复核。'),
  definition: l('AI transformation for cross-border e-commerce means building workflows that prepare multilingual SKU listings from product data, summarize product research, draft replies to buyer messages, flag inventory and order exceptions, and compile weekly operations reports, with operators approving anything that changes a listing or reaches a buyer.', '跨境电商的 AI 改造，是搭建这样的工作流：根据产品资料准备多语言 SKU 上架内容，汇总选品调研，起草买家消息回复，标记库存和订单异常，并汇总每周运营报表。任何会改动 listing 或发给买家的内容都由运营确认。'),
  pains: [
    c(l('Listings are copied SKU by SKU', '上架内容逐个 SKU 复制'), l('Titles, bullet points and attributes are rewritten for each marketplace and language.', '标题、卖点和属性要为每个平台和语言重新整理。')),
    c(l('Buyer messages pile up', '买家消息堆积'), l('Shipping, sizing and return questions repeat, but each still needs a careful answer.', '物流、尺码和退货问题反复出现，但每一条都需要认真回复。')),
    c(l('Reports are assembled by hand', '报表靠手工拼'), l('Weekly numbers are exported from several backends and merged in spreadsheets.', '每周数据从多个后台导出，再在表格里合并。')),
  ],
  flows: [
    c(l('Multilingual SKU listing pipeline', '多语言 SKU 上架流水线'), l('Turn product sheets into marketplace-ready listing drafts with attributes and checks for missing fields.', '把产品表转成可上架的 listing 草稿，补齐属性并检查缺失字段。'), l('Catalog', '商品')),
    c(l('Buyer message drafts', '买家消息草稿'), l('Match incoming questions to order data and policy, and draft replies for support staff to approve.', '把买家问题与订单数据和政策匹配，起草回复交客服确认。'), l('Support', '客服')),
    c(l('Operations report and exceptions', '运营报表与异常'), l('Collect sales, inventory and ad data into one weekly report and flag items that need attention.', '把销售、库存和广告数据汇总成一份周报，并标出需要关注的项目。'), l('Ops', '运营')),
  ],
  inputs: [l('Product data sheets', '产品资料表'), l('Marketplace orders and messages', '平台订单与消息'), l('Inventory and ad exports', '库存与广告导出')],
  outputs: [l('Listing drafts', '上架草稿'), l('Reply drafts', '回复草稿'), l('Weekly operations report', '每周运营报表')],
  review: [l('Operators approve listing changes', 'listing 改动由运营确认'), l('Support staff approve buyer replies', '买家回复由客服确认')],
  metrics: [
    { value: l('25 → 10 min', '25 → 10 分钟'), label: l('Preparing one SKU listing draft', '准备一个 SKU 上架草稿的时间') },
    { value: l('60 / week', '每周 60 个'), label: l('Sample SKU volume used for this estimate', '用于估算的示例 SKU 数量') },
    { value: l('~15 h', '约 15 小时'), label: l('Illustrative weekly hours saved on listing preparation', '示意每周在上架准备上节省的工时') },
  ],
  faqs: commonFaq(l('cross-border stores', '跨境电商')),
  related: ['/services/b2c/', '/workflows/multilingual-sku-listing/', '/services/social/tiktok/', '/cases/'],
  audience: l('Cross-border e-commerce companies', '跨境电商公司'),
});

inputs.push({
  slug: 'ecommerce-agencies', group: 'audience',
  name: l('E-commerce agencies & operators', '国内代运营和电商公司'),
  card: l('Multi-client reporting, content production and task handoff for agencies running many stores.', '服务多个店铺的代运营团队的多客户报表、内容生产和任务交接。'),
  metaTitle: l('AI Automation for E-Commerce Agencies & Operators | JumpFDE', '代运营与电商公司 AI 改造：多客户报表与内容生产｜JumpFDE'),
  metaDesc: l('AI workflows for e-commerce agencies and operators: multi-client weekly reports, content drafts, campaign checklists and client handoff notes with human review.', '面向电商代运营与电商公司的 AI 工作流：多客户周报、内容草稿、活动检查清单与客户交接记录，保留人工复核。'),
  h1: l('AI workflows for agencies and e-commerce operators', '国内代运营和电商公司的 AI 工作流改造'),
  lead: l('Agencies repeat the same reporting, content and campaign work for every client. JumpFDE builds shared workflows that prepare this work per client while keeping each client’s data separate.', '代运营要为每个客户重复做报表、内容和活动工作。JumpFDE 搭建可复用的工作流，按客户准备这些工作，同时保持各客户数据相互隔离。'),
  definition: l('AI transformation for e-commerce agencies and operators means standardizing repeated client work: collecting store data into client reports, drafting product and campaign content, preparing campaign checklists, and writing handoff notes between account managers, with each client kept in a separate workspace and account managers reviewing deliverables before they reach the client.', '代运营和电商公司的 AI 改造，是把重复的客户工作标准化：汇总店铺数据生成客户报告，起草商品和活动内容，准备活动检查清单，并在客户经理之间生成交接记录。每个客户使用独立的工作区，交付物在发给客户前由客户经理审核。'),
  pains: [
    c(l('Reports multiply with clients', '客户越多报表越多'), l('Each client wants a weekly report in a slightly different format.', '每个客户都要一份格式略有不同的周报。')),
    c(l('Content volume is high', '内容产量要求高'), l('Product pages, posts and campaign copy are produced continuously across clients.', '商品页、帖子和活动文案要在多个客户之间持续产出。')),
    c(l('Handoffs lose context', '交接容易丢上下文'), l('When staff change accounts, decisions and open issues are scattered across chats.', '人员调整负责的客户时，决策和未完成事项散落在各个聊天记录里。')),
  ],
  flows: [
    c(l('Multi-client weekly reports', '多客户周报'), l('Pull each client’s store data into a report template with highlights and suggested actions for the account manager.', '把每个客户的店铺数据填入报告模板，附上重点和建议动作，交给客户经理。'), l('Reporting', '报表')),
    c(l('Content draft queue', '内容草稿队列'), l('Generate product and campaign drafts per client brief, queued for review by the content lead.', '按客户需求生成商品和活动草稿，排队等待内容负责人审核。'), l('Content', '内容')),
    c(l('Account handoff notes', '客户交接记录'), l('Summarize recent decisions, open tasks and risks when an account changes hands.', '客户更换负责人时，汇总近期决策、未完成任务和风险。'), l('Handoff', '交接')),
  ],
  inputs: [l('Client store exports', '客户店铺导出数据'), l('Client briefs and brand rules', '客户需求与品牌规范'), l('Chat and task records', '聊天与任务记录')],
  outputs: [l('Client report drafts', '客户报告草稿'), l('Content drafts', '内容草稿'), l('Handoff summaries', '交接摘要')],
  review: [l('Account managers approve client-facing reports', '面向客户的报告由客户经理确认'), l('Client data stays in separate workspaces', '客户数据保存在相互隔离的工作区')],
  metrics: [
    { value: l('90 → 35 min', '90 → 35 分钟'), label: l('Preparing one client weekly report', '准备一份客户周报的时间') },
    { value: l('12 clients', '12 个客户'), label: l('Sample agency portfolio used for this estimate', '用于估算的示例客户数量') },
    { value: l('~11 h', '约 11 小时'), label: l('Illustrative weekly hours saved on reporting', '示意每周在报表上节省的工时') },
  ],
  faqs: commonFaq(l('agencies', '代运营公司')),
  related: ['/services/b2c/', '/services/social/', '/resources/', '/cases/'],
  audience: l('E-commerce agencies and operators', '电商代运营与电商公司'),
});

inputs.push({
  slug: 'b2b', group: 'business',
  name: l('B2B', 'B2B'),
  card: l('Lead qualification, RFQ handling, proposals and account follow-up for longer sales cycles.', '面向较长销售周期的线索筛选、询价处理、方案草稿与客户跟进。'),
  metaTitle: l('B2B AI Workflow Automation: Leads, RFQs & Follow-Up | JumpFDE', 'B2B AI 工作流自动化：线索、询价与跟进｜JumpFDE'),
  metaDesc: l('B2B AI workflows for lead qualification, RFQ and inquiry handling, proposal drafts, meeting notes and account follow-up, with sales review before anything reaches a buyer.', 'B2B AI 工作流：线索筛选、询价处理、方案草稿、会议纪要与客户跟进，任何内容到达买家前都由销售审核。'),
  h1: l('B2B AI workflows for leads, RFQs and account follow-up', 'B2B AI 工作流：线索、询价与客户跟进'),
  lead: l('B2B deals move through many touches: qualification, RFQs, proposals, meetings and follow-ups. JumpFDE automates the preparation around each touch so sales teams spend time on buyers.', 'B2B 成交要经过多次接触：筛选、询价、方案、会议和跟进。JumpFDE 把每次接触前后的准备工作自动化，让销售把时间花在买家身上。'),
  definition: l('B2B AI workflow automation connects inbound leads, RFQs, CRM records and meeting notes so that leads are qualified against your criteria, RFQ requirements are extracted into a structured brief, proposal drafts are prepared from approved templates, and follow-up tasks are created after each meeting. Sales staff review every proposal and message.', 'B2B AI 工作流自动化把进来的线索、询价、CRM 记录和会议纪要连接起来：按你的标准筛选线索，把询价要求提取成结构化简报，用已审核的模板准备方案草稿，并在每次会议后创建跟进任务。每份方案和每条消息都由销售审核。'),
  pains: [
    c(l('Leads are qualified inconsistently', '线索筛选标准不一'), l('Different salespeople judge fit differently, and good leads wait.', '不同销售对匹配度的判断不同，优质线索因此被搁置。')),
    c(l('RFQs hide requirements', '询价里的要求容易漏'), l('Quantities, specs, deadlines and compliance needs are buried in long emails and attachments.', '数量、规格、交期和合规要求藏在长邮件和附件里。')),
    c(l('Follow-up depends on memory', '跟进靠记忆'), l('Action items from meetings are not always written back to the CRM.', '会议里的待办事项不一定会写回 CRM。')),
  ],
  flows: [
    c(l('Lead qualification', '线索筛选'), l('Score inbound leads against your criteria and summarize why, with uncertain leads routed to a person.', '按你的标准给进来的线索打分并说明理由，不确定的线索交给人工。'), l('Leads', '线索')),
    c(l('RFQ brief extraction', '询价简报提取'), l('Extract requirements from RFQ emails and attachments into a structured brief for quoting.', '从询价邮件和附件中提取要求，整理成用于报价的结构化简报。'), l('RFQ', '询价')),
    c(l('Meeting notes to CRM', '会议纪要写入 CRM'), l('Turn meeting notes into summaries, action items and CRM updates with follow-up drafts.', '把会议记录转成摘要、待办和 CRM 更新，并准备跟进草稿。'), l('Accounts', '客户')),
  ],
  inputs: [l('Inbound leads and RFQs', '进来的线索与询价'), l('CRM and meeting notes', 'CRM 与会议记录'), l('Approved proposal templates', '已审核的方案模板')],
  outputs: [l('Qualified lead summaries', '筛选后的线索摘要'), l('RFQ briefs', '询价简报'), l('Proposal and follow-up drafts', '方案与跟进草稿')],
  review: [l('Sales approves proposals and outbound messages', '方案和对外消息由销售确认'), l('Pricing decisions stay with the sales lead', '定价决策由销售负责人把关')],
  metrics: [
    { value: l('30 → 12 min', '30 → 12 分钟'), label: l('Turning one RFQ into a structured brief', '把一份询价整理成结构化简报的时间') },
    { value: l('25 / week', '每周 25 份'), label: l('Sample RFQ volume used for this estimate', '用于估算的示例询价量') },
    { value: l('~7.5 h', '约 7.5 小时'), label: l('Illustrative weekly hours saved on RFQ preparation', '示意每周在询价准备上节省的工时') },
  ],
  faqs: commonFaq(l('B2B teams', 'B2B 团队')),
  related: ['/services/foreign-trade/', '/services/internal-ai/', '/workflows/inquiry-crm-handoff/', '/insights/'],
  audience: l('B2B sales and account teams', 'B2B 销售与客户团队'),
});

inputs.push({
  slug: 'b2c', group: 'business',
  name: l('B2C', 'B2C'),
  card: l('Customer messages, reviews, product content and campaign operations for consumer brands.', '面向消费品牌的客户消息、评价、商品内容与活动运营。'),
  metaTitle: l('B2C AI Workflow Automation for Consumer Brands | JumpFDE', 'B2C AI 工作流自动化：客服、评价与商品内容｜JumpFDE'),
  metaDesc: l('B2C AI workflows for consumer brands: customer message drafts, review analysis, product content, campaign preparation and repeat-purchase follow-ups with human review.', '面向消费品牌的 B2C AI 工作流：客户消息草稿、评价分析、商品内容、活动准备与复购跟进，保留人工复核。'),
  h1: l('B2C AI workflows for customer messages, content and campaigns', 'B2C AI 工作流：客户消息、内容与活动'),
  lead: l('Consumer brands handle high volumes of similar questions, reviews and content updates. JumpFDE prepares replies, insights and drafts so the team can respond faster without losing its voice.', '消费品牌要处理大量相似的问题、评价和内容更新。JumpFDE 准备好回复、洞察和草稿，让团队响应更快，同时保持品牌语气。'),
  definition: l('B2C AI workflow automation helps consumer brands draft replies to customer questions, group reviews into product and service insights, prepare product content updates, and plan campaign tasks and repeat-purchase follow-ups. Customer-facing replies and published content are approved by the team.', 'B2C AI 工作流自动化帮助消费品牌起草客户问题回复，把评价归纳为产品和服务洞察，准备商品内容更新，并规划活动任务和复购跟进。面向客户的回复和发布内容都由团队确认。'),
  pains: [
    c(l('Repetitive customer questions', '重复的客户问题'), l('Shipping, returns and product questions repeat daily across channels.', '物流、退货和产品问题每天在各个渠道重复出现。')),
    c(l('Reviews are rarely analyzed', '评价很少被分析'), l('Feedback sits in marketplaces and social comments without being summarized.', '反馈散落在平台和社媒评论里，没有被汇总。')),
    c(l('Campaign prep is manual', '活动准备靠手工'), l('Assets, copy and checklists are rebuilt for every promotion.', '每次促销都要重新准备素材、文案和检查清单。')),
  ],
  flows: [
    c(l('Customer reply drafts', '客户回复草稿'), l('Match questions to order status and policy, and draft replies in the brand voice for approval.', '把问题与订单状态和政策匹配，按品牌语气起草回复等待确认。'), l('Support', '客服')),
    c(l('Review insight digest', '评价洞察摘要'), l('Group reviews and comments into themes, issues and product suggestions each week.', '每周把评价和评论归纳为主题、问题和产品建议。'), l('Insights', '洞察')),
    c(l('Campaign preparation', '活动准备'), l('Prepare campaign copy drafts, asset lists and checklists from the campaign brief.', '根据活动简报准备文案草稿、素材清单和检查清单。'), l('Campaigns', '活动')),
  ],
  inputs: [l('Customer messages', '客户消息'), l('Reviews and comments', '评价与评论'), l('Campaign briefs', '活动简报')],
  outputs: [l('Reply drafts', '回复草稿'), l('Weekly insight digest', '每周洞察摘要'), l('Campaign drafts and checklists', '活动草稿与检查清单')],
  review: [l('Support staff approve replies', '回复由客服确认'), l('Marketing approves published content', '发布内容由市场团队确认')],
  metrics: [
    { value: l('6 → 2.5 min', '6 → 2.5 分钟'), label: l('Handling one routine customer question', '处理一条常规客户问题的时间') },
    { value: l('150 / week', '每周 150 条'), label: l('Sample message volume used for this estimate', '用于估算的示例消息量') },
    { value: l('~8.7 h', '约 8.7 小时'), label: l('Illustrative weekly hours saved on support', '示意每周在客服上节省的工时') },
  ],
  faqs: commonFaq(l('consumer brands', '消费品牌')),
  related: ['/services/cross-border-ecommerce/', '/services/social/', '/services/personal-team-ip/', '/cases/'],
  audience: l('Consumer brands and B2C teams', '消费品牌与 B2C 团队'),
});

inputs.push({
  slug: 'personal-team-ip', group: 'business',
  name: l('Personal & team IP', '个人 IP 与团队 IP'),
  card: l('Topic research, scripts, repurposing and comment triage for creators and founder-led brands.', '面向创作者和创始人品牌的选题调研、脚本、内容改写与评论分拣。'),
  metaTitle: l('AI Workflows for Personal & Team IP Content Operations | JumpFDE', '个人 IP 与团队 IP 的 AI 内容运营工作流｜JumpFDE'),
  metaDesc: l('AI workflows for personal and team IP: topic research, script and outline drafts, cross-platform repurposing, comment and DM triage, and content calendars with human review.', '个人 IP 与团队 IP 的 AI 工作流：选题调研、脚本与大纲草稿、跨平台内容改写、评论与私信分拣、内容排期，保留人工复核。'),
  h1: l('AI workflows for personal IP and team IP operations', '个人 IP 与团队 IP 的 AI 工作流'),
  lead: l('Creators and founder-led teams spend more time preparing content than creating it. JumpFDE builds workflows that research topics, draft outlines and repurpose content while the voice stays yours.', '创作者和创始人团队花在准备内容上的时间往往比创作本身还多。JumpFDE 搭建的工作流负责选题调研、起草大纲和改写内容，表达风格仍然由你决定。'),
  definition: l('AI workflows for personal and team IP cover the operations around content: collecting topic ideas and audience questions, drafting outlines and scripts, adapting one piece of content for several platforms, sorting comments and messages into leads and questions, and keeping a content calendar. The creator approves every published piece.', '个人 IP 与团队 IP 的 AI 工作流覆盖内容周边的运营工作：收集选题和受众问题，起草大纲和脚本，把一条内容改写成适合多个平台的版本，把评论和私信分成线索和问题，并维护内容排期。每一条发布内容都由创作者确认。'),
  pains: [
    c(l('Topic research is scattered', '选题调研很分散'), l('Ideas, comments and trends live in different apps and notes.', '灵感、评论和热点分散在不同应用和笔记里。')),
    c(l('Repurposing takes hours', '内容改写耗时'), l('One video or article needs several versions for different platforms.', '一条视频或文章要为不同平台改出多个版本。')),
    c(l('Leads hide in comments', '线索藏在评论里'), l('Purchase or collaboration questions get lost among general comments.', '购买或合作的询问淹没在普通评论中。')),
  ],
  flows: [
    c(l('Topic and question bank', '选题与问题库'), l('Collect audience questions and comments into a topic bank with suggested angles.', '把受众问题和评论收集进选题库，并给出建议角度。'), l('Research', '调研')),
    c(l('Outline and script drafts', '大纲与脚本草稿'), l('Draft outlines and scripts from a chosen topic and your past content style notes.', '根据选定选题和你过往的风格说明起草大纲和脚本。'), l('Creation', '创作')),
    c(l('Cross-platform repurposing', '跨平台改写'), l('Adapt one approved piece into platform-specific drafts, queued for review.', '把一条已确认的内容改写成各平台版本草稿，排队等待审核。'), l('Distribution', '分发')),
  ],
  inputs: [l('Comments and audience questions', '评论与受众问题'), l('Past content and style notes', '过往内容与风格说明'), l('Content calendar', '内容排期')],
  outputs: [l('Topic bank', '选题库'), l('Script and outline drafts', '脚本与大纲草稿'), l('Platform-specific drafts', '各平台版本草稿')],
  review: [l('Creator approves every published piece', '每条发布内容由创作者确认'), l('Collaboration and sales leads are flagged for a person', '合作与销售线索标记给人工跟进')],
  metrics: [
    { value: l('3 → 1.2 h', '3 → 1.2 小时'), label: l('Preparing one piece and its platform versions', '准备一条内容及其各平台版本的时间') },
    { value: l('5 / week', '每周 5 条'), label: l('Sample publishing volume used for this estimate', '用于估算的示例发布量') },
    { value: l('~9 h', '约 9 小时'), label: l('Illustrative weekly hours saved on content operations', '示意每周在内容运营上节省的工时') },
  ],
  faqs: commonFaq(l('creators', '个人与团队 IP')),
  related: ['/services/social/', '/services/social/xiaohongshu/', '/services/social/douyin/', '/services/b2c/'],
  audience: l('Creators, founders and IP teams', '创作者、创始人与 IP 团队'),
});

inputs.push({
  slug: 'internal-ai', group: 'general',
  name: l('Internal AI management & collaboration', '公司内部 AI 管理协作'),
  card: l('Internal knowledge assistants, SOP lookup, meeting notes and approval routing for company teams.', '面向公司团队的内部知识助手、SOP 查询、会议纪要与审批流转。'),
  metaTitle: l('Internal AI Management & Collaboration Workflows | JumpFDE', '公司内部 AI 管理协作：知识库、SOP 与审批流转｜JumpFDE'),
  metaDesc: l('Internal AI collaboration for companies: knowledge base assistants, SOP lookup, meeting notes and action items, approval routing and access boundaries with human oversight.', '公司内部 AI 协作：知识库助手、SOP 查询、会议纪要与待办、审批流转和访问边界，保留人工监督。'),
  h1: l('Internal AI management and collaboration for company teams', '公司内部 AI 管理协作'),
  lead: l('Inside a company, time disappears into searching for documents, repeating answers and chasing approvals. JumpFDE builds internal AI workflows with clear access boundaries and human oversight.', '在公司内部，时间常常耗在找文档、重复回答和催审批上。JumpFDE 搭建带有清晰访问边界和人工监督的内部 AI 工作流。'),
  definition: l('Internal AI management and collaboration means giving teams AI assistants and workflows over their own documents and processes: answering questions from approved knowledge bases with sources, turning meetings into notes and action items, routing approvals to the right owner, and keeping permissions so each team only sees what it should.', '公司内部 AI 管理协作，是让团队在自己的文档和流程上使用 AI 助手和工作流：基于已审核的知识库回答问题并附上来源，把会议整理成纪要和待办，把审批流转给对应负责人，并通过权限控制让每个团队只看到应看到的内容。'),
  pains: [
    c(l('Knowledge is hard to find', '知识难找'), l('SOPs and policies are spread across drives, chats and personal folders.', 'SOP 和制度分散在网盘、聊天记录和个人文件夹里。')),
    c(l('The same questions repeat', '同样的问题反复出现'), l('Experienced staff answer routine questions again and again.', '有经验的同事一遍遍回答常规问题。')),
    c(l('Approvals stall', '审批卡住'), l('Requests wait because nobody knows who owns the next step.', '因为不清楚下一步由谁负责，申请一直在等待。')),
  ],
  flows: [
    c(l('Knowledge base assistant', '知识库助手'), l('Answer internal questions from approved documents and cite the source, with unanswered questions logged for owners.', '基于已审核文档回答内部问题并注明来源，无法回答的问题记录给负责人。'), l('Knowledge', '知识')),
    c(l('Meeting notes and actions', '会议纪要与待办'), l('Turn recordings or notes into summaries, decisions and assigned action items.', '把录音或笔记整理成摘要、决策和分配好的待办事项。'), l('Meetings', '会议')),
    c(l('Approval routing', '审批流转'), l('Route requests to the right owner with the context needed to decide, and remind when items are overdue.', '把申请连同决策所需的背景流转给对应负责人，逾期时自动提醒。'), l('Approvals', '审批')),
  ],
  inputs: [l('Approved internal documents', '已审核的内部文档'), l('Meeting recordings or notes', '会议录音或笔记'), l('Approval requests', '审批申请')],
  outputs: [l('Answers with sources', '附来源的回答'), l('Meeting summaries and actions', '会议摘要与待办'), l('Routed approvals and reminders', '流转的审批与提醒')],
  review: [l('Document owners approve knowledge sources', '知识来源由文档负责人确认'), l('Permissions limit which teams see which documents', '通过权限限制各团队可见的文档')],
  metrics: [
    { value: l('12 → 3 min', '12 → 3 分钟'), label: l('Finding an answer in internal SOPs', '在内部 SOP 中找到一个答案的时间') },
    { value: l('80 / week', '每周 80 次'), label: l('Sample internal question volume', '示例内部提问量') },
    { value: l('~12 h', '约 12 小时'), label: l('Illustrative weekly hours saved across the team', '示意团队每周节省的工时') },
  ],
  faqs: commonFaq(l('internal teams', '内部团队')),
  related: ['/resources/security-boundaries/', '/capabilities/', '/services/b2b/', '/compare/vs-inhouse-team/'],
  audience: l('Company operations and management teams', '公司运营与管理团队'),
});

inputs.push({
  slug: 'social', group: 'social-hub',
  name: l('Social automation', '社媒自动化'),
  card: l('Content, comment and lead workflows across seven social platforms.', '覆盖七大社媒平台的内容、评论与线索工作流。'),
  metaTitle: l('Social Media Automation Across 7 Platforms | JumpFDE', '社媒自动化：七大平台内容、评论与线索工作流｜JumpFDE'),
  metaDesc: l('Social media automation for Instagram, Xiaohongshu, Douyin, TikTok, Facebook, WeChat Channels and Reddit: content drafts, comment triage, lead capture and reporting with human review.', '面向 Instagram、小红书、抖音、TikTok、Facebook、视频号和 Reddit 的社媒自动化：内容草稿、评论分拣、线索收集与报表，保留人工复核。'),
  h1: l('Social media automation for seven platforms', '覆盖七大平台的社媒自动化'),
  lead: l('Social teams repeat the same work on every platform: planning, drafting, replying, sorting comments and reporting. JumpFDE builds workflows that prepare this work per platform and keep publishing and replies under human review.', '社媒团队在每个平台都重复同样的工作：策划、起草、回复、分拣评论和做报表。JumpFDE 按平台搭建准备工作流，发布和回复始终由人工审核。'),
  definition: l('Social media automation at JumpFDE means workflows that support content planning, draft captions and scripts, adapt content to each platform, sort comments and direct messages into questions, leads and issues, and compile performance summaries for Instagram, Xiaohongshu, Douyin, TikTok, Facebook, WeChat Channels and Reddit. It does not mean spam, fake engagement or automated posting without review.', 'JumpFDE 的社媒自动化，是指支持内容策划、起草文案和脚本、把内容适配到各平台、把评论和私信分成问题、线索和异常，并汇总 Instagram、小红书、抖音、TikTok、Facebook、视频号和 Reddit 的表现数据的工作流。它不意味着刷量、虚假互动或未经审核的自动发布。'),
  pains: [], flows: [], inputs: [], outputs: [], review: [], metrics: [], faqs: [], related: [],
});

interface Platform {
  slug: string; name: L; card: L; context: L; focus: L;
  pains: [L, L][]; flows: [L, L, L][];
  inputs: L[]; outputs: L[]; review: L[];
  metric: [L, L, L]; related: string[];
}

const platforms: Platform[] = [
  {
    slug: 'instagram', name: l('Instagram', 'Instagram'),
    card: l('Caption drafts, content calendar, comment and DM triage for brand and product accounts.', '品牌与产品账号的文案草稿、内容排期、评论与私信分拣。'),
    context: l('Instagram accounts for brands and exporters mix product posts, Reels, Stories, comments and direct messages, and overseas buyers often ask about products in DMs.', '品牌和外贸企业的 Instagram 账号同时有产品帖、Reels、Stories、评论和私信，海外买家经常在私信里询问产品。'),
    focus: l('caption and hashtag drafts, a content calendar, comment replies and DM lead routing', '文案与话题标签草稿、内容排期、评论回复和私信线索分流'),
    pains: [
      [l('Captions rewritten for every post', '每条帖子都重写文案'), l('Product details, tone and hashtags are assembled by hand for each post and Reel.', '每条帖子和 Reel 的产品信息、语气和话题标签都要手工整理。')],
      [l('DMs mix buyers and noise', '私信里买家和无关消息混在一起'), l('Wholesale or product questions sit next to spam and general comments.', '批发或产品咨询和垃圾消息、普通评论混在一起。')],
      [l('Performance is checked late', '数据复盘滞后'), l('Post results are reviewed only when someone exports insights manually.', '只有有人手动导出数据时才会复盘帖子效果。')],
    ],
    flows: [
      [l('Caption and calendar drafts', '文案与排期草稿'), l('Draft captions, hashtag sets and calendar slots from product notes and past posts.', '根据产品说明和过往帖子起草文案、话题标签组合和排期位置。'), l('Content', '内容')],
      [l('Comment reply drafts', '评论回复草稿'), l('Group comments by intent and draft replies for the social manager to approve.', '按意图给评论分组，起草回复交社媒负责人确认。'), l('Community', '互动')],
      [l('DM lead routing', '私信线索分流'), l('Identify product and wholesale inquiries in DMs and pass a summary to sales or CRM.', '识别私信中的产品和批发咨询，把摘要转给销售或 CRM。'), l('Leads', '线索')],
    ],
    inputs: [l('Product notes and asset list', '产品说明与素材清单'), l('Comments and DMs', '评论与私信'), l('Insights exports', '数据导出')],
    outputs: [l('Caption drafts and calendar', '文案草稿与排期'), l('Reply drafts', '回复草稿'), l('Lead summaries', '线索摘要')],
    review: [l('Social manager approves posts and replies', '帖子和回复由社媒负责人确认'), l('No automated likes, follows or bulk DMs', '不做自动点赞、关注或批量私信')],
    metric: [l('20 → 8 min', '20 → 8 分钟'), l('Preparing one post with caption and hashtags', '准备一条带文案和话题标签的帖子'), l('~3 h', '约 3 小时')],
    related: ['/services/social/', '/services/b2c/', '/services/cross-border-ecommerce/', '/services/social/facebook/'],
  },
  {
    slug: 'xiaohongshu', name: l('Xiaohongshu', '小红书'),
    card: l('Note topic research, title and copy drafts, comment questions and lead notes.', '笔记选题调研、标题与正文草稿、评论问题与线索记录。'),
    context: l('Xiaohongshu notes rely on search-friendly titles, useful detail and authentic tone, and comments often contain product questions and purchase intent.', '小红书笔记依赖利于搜索的标题、实用细节和真实语气，评论里经常出现产品问题和购买意向。'),
    focus: l('topic research from comments and search terms, note title and body drafts, comment question sorting and lead notes', '基于评论和搜索词的选题调研、笔记标题与正文草稿、评论问题分拣和线索记录'),
    pains: [
      [l('Topic ideas are guessed', '选题靠感觉'), l('Teams plan notes without systematically collecting what users ask.', '团队策划笔记时，没有系统地收集用户在问什么。')],
      [l('Each note takes long to write', '每篇笔记写作耗时'), l('Titles, body, tags and cover text are drafted and revised repeatedly.', '标题、正文、标签和封面文字要反复起草和修改。')],
      [l('Comment questions go unanswered', '评论问题没人回'), l('Questions about specs, price or usage are buried under general comments.', '关于规格、价格或用法的问题被普通评论淹没。')],
    ],
    flows: [
      [l('Topic research bank', '选题调研库'), l('Collect comment questions and search terms into a topic bank with suggested angles.', '把评论问题和搜索词收集进选题库，并给出建议角度。'), l('Research', '调研')],
      [l('Note drafts', '笔记草稿'), l('Draft titles, body copy and tags from product facts and brand tone notes for review.', '根据产品事实和品牌语气说明起草标题、正文和标签，等待审核。'), l('Content', '内容')],
      [l('Comment triage and leads', '评论分拣与线索'), l('Sort comments into questions, leads and feedback, and draft answers for approval.', '把评论分成问题、线索和反馈，并起草回答等待确认。'), l('Community', '互动')],
    ],
    inputs: [l('Product facts and brand tone notes', '产品事实与品牌语气说明'), l('Comments and search terms', '评论与搜索词')],
    outputs: [l('Topic bank', '选题库'), l('Note drafts', '笔记草稿'), l('Comment answers and lead notes', '评论回答与线索记录')],
    review: [l('Operator approves every note before publishing', '每篇笔记发布前由运营确认'), l('Claims about products are checked against product facts', '产品相关表述会对照产品事实核对')],
    metric: [l('60 → 25 min', '60 → 25 分钟'), l('Preparing one note from topic to draft', '一篇笔记从选题到草稿的时间'), l('~3.5 h', '约 3.5 小时')],
    related: ['/services/social/', '/services/personal-team-ip/', '/services/ecommerce-agencies/', '/services/social/douyin/'],
  },
  {
    slug: 'douyin', name: l('Douyin', '抖音'),
    card: l('Short-video script outlines, comment triage, live-stream recaps and lead follow-up.', '短视频脚本大纲、评论分拣、直播复盘与线索跟进。'),
    context: l('Douyin operations combine short videos, live streams, comments and store or lead messages, with a fast publishing rhythm.', '抖音运营结合短视频、直播、评论以及店铺或线索消息，发布节奏很快。'),
    focus: l('script outlines, comment and message triage, live-stream recap notes and lead follow-up drafts', '脚本大纲、评论与消息分拣、直播复盘记录和线索跟进草稿'),
    pains: [
      [l('Scripts are written from scratch', '脚本每次从零写'), l('Hooks, talking points and captions are prepared for each video.', '每条视频的开头、要点和文案都要重新准备。')],
      [l('Live streams leave loose ends', '直播后留下很多尾巴'), l('Questions, leads and issues from live comments are not summarized afterwards.', '直播评论里的问题、线索和异常事后没有被汇总。')],
      [l('Leads are followed late', '线索跟进滞后'), l('Messages asking for quotes or details wait until someone has time.', '询问报价或详情的消息要等到有人有空才处理。')],
    ],
    flows: [
      [l('Script outline drafts', '脚本大纲草稿'), l('Draft hooks, talking points and captions from product facts and past high-performing videos.', '根据产品事实和过往表现好的视频起草开头、要点和文案。'), l('Content', '内容')],
      [l('Live-stream recap', '直播复盘'), l('Summarize live comments into questions, leads, complaints and content ideas.', '把直播评论汇总成问题、线索、投诉和内容灵感。'), l('Live', '直播')],
      [l('Lead follow-up drafts', '线索跟进草稿'), l('Prepare follow-up drafts and task lists for leads captured in comments and messages.', '为评论和消息中收集到的线索准备跟进草稿和任务清单。'), l('Leads', '线索')],
    ],
    inputs: [l('Product facts and past videos', '产品事实与过往视频'), l('Comments and messages', '评论与消息'), l('Live-stream comment logs', '直播评论记录')],
    outputs: [l('Script outlines', '脚本大纲'), l('Recap summaries', '复盘摘要'), l('Follow-up drafts', '跟进草稿')],
    review: [l('Content lead approves scripts before production', '脚本在制作前由内容负责人确认'), l('Sales or support approves follow-up messages', '跟进消息由销售或客服确认')],
    metric: [l('45 → 18 min', '45 → 18 分钟'), l('Preparing one short-video script outline', '准备一条短视频脚本大纲的时间'), l('~3.2 h', '约 3.2 小时')],
    related: ['/services/social/', '/services/social/tiktok/', '/services/personal-team-ip/', '/services/b2c/'],
  },
  {
    slug: 'tiktok', name: l('TikTok', 'TikTok'),
    card: l('Video script drafts, comment triage, shop inquiry handoff and weekly performance summaries.', '视频脚本草稿、评论分拣、店铺咨询交接与每周表现摘要。'),
    context: l('TikTok teams selling overseas manage short videos, comments in several languages, shop inquiries and creator collaborations.', '面向海外销售的 TikTok 团队要管理短视频、多语言评论、店铺咨询和达人合作。'),
    focus: l('script drafts, multilingual comment triage, shop inquiry handoff and weekly performance summaries', '脚本草稿、多语言评论分拣、店铺咨询交接和每周表现摘要'),
    pains: [
      [l('Comments arrive in several languages', '评论有多种语言'), l('Questions about shipping, sizing and price need sorting before anyone can answer.', '关于物流、尺码和价格的问题要先分拣才能回复。')],
      [l('Shop inquiries are missed', '店铺咨询被漏掉'), l('Purchase questions in comments are not passed to the shop or support team.', '评论里的购买问题没有转给店铺或客服团队。')],
      [l('Weekly review is manual', '周复盘靠手工'), l('Views, engagement and shop results are collected from different screens.', '播放、互动和店铺数据要从不同页面收集。')],
    ],
    flows: [
      [l('Script and hook drafts', '脚本与开头草稿'), l('Draft hooks, scripts and captions for planned videos, adapted to the target market.', '为计划中的视频起草开头、脚本和文案，并适配目标市场。'), l('Content', '内容')],
      [l('Comment triage and shop handoff', '评论分拣与店铺交接'), l('Sort comments by language and intent, and pass purchase inquiries to the shop or support queue.', '按语言和意图分拣评论，把购买咨询转给店铺或客服队列。'), l('Commerce', '成交')],
      [l('Weekly performance summary', '每周表现摘要'), l('Compile video and shop metrics into a weekly summary with suggested next tests.', '把视频和店铺指标汇总成每周摘要，并给出下一步测试建议。'), l('Reporting', '报表')],
    ],
    inputs: [l('Product facts and market notes', '产品事实与市场说明'), l('Comments and shop messages', '评论与店铺消息'), l('Analytics exports', '数据分析导出')],
    outputs: [l('Script drafts', '脚本草稿'), l('Sorted comments and inquiry handoffs', '分拣后的评论与咨询交接'), l('Weekly summary', '每周摘要')],
    review: [l('Content lead approves scripts and captions', '脚本和文案由内容负责人确认'), l('Support approves replies to buyers', '给买家的回复由客服确认')],
    metric: [l('35 → 14 min', '35 → 14 分钟'), l('Sorting and answering one batch of comments', '分拣并回复一批评论的时间'), l('~4 h', '约 4 小时')],
    related: ['/services/social/', '/services/cross-border-ecommerce/', '/services/social/douyin/', '/services/b2c/'],
  },
  {
    slug: 'facebook', name: l('Facebook', 'Facebook'),
    card: l('Page post drafts, group and comment triage, lead form to CRM handoff.', '主页帖子草稿、小组与评论分拣、潜在客户表单到 CRM 的交接。'),
    context: l('Facebook is still widely used by exporters and B2B sellers through pages, groups, comments, Messenger and lead forms.', '外贸和 B2B 卖家仍然广泛使用 Facebook 的主页、小组、评论、Messenger 和潜在客户表单。'),
    focus: l('page post drafts, group and comment triage, Messenger inquiry summaries and lead form to CRM handoff', '主页帖子草稿、小组与评论分拣、Messenger 咨询摘要和潜在客户表单到 CRM 的交接'),
    pains: [
      [l('Lead forms are copied by hand', '表单线索靠手工复制'), l('Leads from lead ads are exported and entered into CRM later.', '广告表单里的线索要导出后再录入 CRM。')],
      [l('Group activity is hard to track', '小组动态难追踪'), l('Relevant questions in groups are noticed only when someone scrolls through.', '小组里的相关问题只有有人翻看时才会被发现。')],
      [l('Messenger inquiries wait', 'Messenger 咨询等待'), l('Buyer questions arrive outside working hours and wait for a reply.', '买家问题在非工作时间到达，只能等待回复。')],
    ],
    flows: [
      [l('Page post drafts', '主页帖子草稿'), l('Draft page posts and captions from product updates and campaign plans.', '根据产品更新和活动计划起草主页帖子和文案。'), l('Content', '内容')],
      [l('Lead form to CRM', '表单线索进 CRM'), l('Move lead form submissions into CRM with extracted fields and a suggested owner.', '把表单提交写入 CRM，提取字段并建议负责人。'), l('Leads', '线索')],
      [l('Messenger and group triage', 'Messenger 与小组分拣'), l('Summarize Messenger inquiries and relevant group questions, and draft replies for review.', '汇总 Messenger 咨询和小组里的相关问题，起草回复等待审核。'), l('Community', '互动')],
    ],
    inputs: [l('Lead form submissions', '表单提交'), l('Messenger and group messages', 'Messenger 与小组消息'), l('Product updates', '产品更新')],
    outputs: [l('CRM lead records', 'CRM 线索记录'), l('Inquiry summaries', '咨询摘要'), l('Post and reply drafts', '帖子与回复草稿')],
    review: [l('Sales approves replies to buyers', '给买家的回复由销售确认'), l('Group participation follows each group’s rules', '参与小组讨论遵守各小组规则')],
    metric: [l('10 → 3 min', '10 → 3 分钟'), l('Moving one lead form submission into CRM', '把一条表单线索写入 CRM 的时间'), l('~3.5 h', '约 3.5 小时')],
    related: ['/services/social/', '/services/foreign-trade/', '/services/b2b/', '/workflows/inquiry-crm-handoff/'],
  },
  {
    slug: 'wechat-channels', name: l('WeChat Channels', '视频号'),
    card: l('Video topic and script drafts, comment triage and lead capture into sheets or CRM.', '视频选题与脚本草稿、评论分拣，以及线索记录到表格或 CRM。'),
    context: l('WeChat Channels sits close to private-domain operations: videos, live streams, comments and follow-up in WeChat chats and groups.', '视频号与私域运营紧密相连：视频、直播、评论，以及在微信聊天和社群里的后续跟进。'),
    focus: l('topic and script drafts, comment triage, live recaps and lead capture into sheets or CRM', '选题与脚本草稿、评论分拣、直播复盘和线索记录到表格或 CRM'),
    pains: [
      [l('Private-domain follow-up is manual', '私域跟进靠手工'), l('Interested viewers are recorded by hand after comments or live streams.', '有意向的观众要在评论或直播后手工记录。')],
      [l('Content planning lacks input', '内容策划缺少依据'), l('Topics are chosen without summarizing what viewers ask.', '选题时没有汇总观众在问什么。')],
      [l('Live streams are not reviewed', '直播缺少复盘'), l('Questions and leads from live streams are lost once the stream ends.', '直播结束后，直播中的问题和线索就丢失了。')],
    ],
    flows: [
      [l('Topic and script drafts', '选题与脚本草稿'), l('Draft topics and scripts from viewer questions and product facts.', '根据观众问题和产品事实起草选题和脚本。'), l('Content', '内容')],
      [l('Comment triage', '评论分拣'), l('Sort comments into questions, leads and feedback, and draft replies for approval.', '把评论分成问题、线索和反馈，起草回复等待确认。'), l('Community', '互动')],
      [l('Lead capture to sheets or CRM', '线索记录到表格或 CRM'), l('Record interested viewers with context for private-domain follow-up.', '记录有意向的观众及背景信息，便于私域跟进。'), l('Leads', '线索')],
    ],
    inputs: [l('Viewer comments and questions', '观众评论与问题'), l('Product facts', '产品事实'), l('Live-stream records', '直播记录')],
    outputs: [l('Topic and script drafts', '选题与脚本草稿'), l('Reply drafts', '回复草稿'), l('Lead records', '线索记录')],
    review: [l('Operator approves scripts and replies', '脚本和回复由运营确认'), l('Follow-up messages are sent by a person', '跟进消息由人工发送')],
    metric: [l('40 → 16 min', '40 → 16 分钟'), l('Summarizing one live stream and its leads', '复盘一场直播及其线索的时间'), l('~2 h', '约 2 小时')],
    related: ['/services/social/', '/services/personal-team-ip/', '/services/social/douyin/', '/services/b2b/'],
  },
  {
    slug: 'reddit', name: l('Reddit', 'Reddit'),
    card: l('Thread monitoring, community question summaries and reply drafts with human approval.', '帖子监测、社区问题汇总，以及经人工确认的回复草稿。'),
    context: l('Reddit communities discuss products candidly and dislike promotional replies, so brands need to listen carefully and respond only where it is useful and allowed.', 'Reddit 社区对产品的讨论很直接，也不喜欢推广式回复，品牌需要认真倾听，只在有帮助且被允许的地方回应。'),
    focus: l('thread monitoring, summaries of community questions and product feedback, and reply drafts that a person approves', '帖子监测、社区问题与产品反馈汇总，以及由人工确认的回复草稿'),
    pains: [
      [l('Relevant threads are missed', '相关讨论被错过'), l('Mentions of your category or product appear across many subreddits.', '关于你所在品类或产品的提及分散在很多 subreddit。')],
      [l('Feedback is not collected', '反馈没有被收集'), l('Honest product feedback in threads is rarely summarized for product teams.', '帖子里真实的产品反馈很少被汇总给产品团队。')],
      [l('Replies can backfire', '回复可能适得其反'), l('Promotional or off-rule replies damage trust in a community.', '推广式或违反规则的回复会损害社区信任。')],
    ],
    flows: [
      [l('Thread monitoring digest', '讨论监测摘要'), l('Collect relevant threads and mentions into a daily or weekly digest.', '把相关帖子和提及汇总成每日或每周摘要。'), l('Listening', '倾听')],
      [l('Feedback summary', '反馈汇总'), l('Group product feedback and recurring questions into themes for product and support teams.', '把产品反馈和反复出现的问题归纳成主题，交给产品和客服团队。'), l('Insights', '洞察')],
      [l('Reply drafts for approval', '待确认的回复草稿'), l('Draft helpful, non-promotional replies with the subreddit rules noted, for a person to approve or discard.', '起草有帮助、非推广的回复，并标注 subreddit 规则，由人工决定是否发布。'), l('Community', '互动')],
    ],
    inputs: [l('Public threads and mentions', '公开帖子与提及'), l('Subreddit rules', 'subreddit 规则'), l('Product facts', '产品事实')],
    outputs: [l('Monitoring digest', '监测摘要'), l('Feedback themes', '反馈主题'), l('Reply drafts for review', '待审核的回复草稿')],
    review: [l('A person approves every reply before posting', '每条回复发布前由人工确认'), l('No automated posting, voting or mass messaging', '不做自动发帖、投票或群发消息')],
    metric: [l('5 → 1.5 h', '5 → 1.5 小时'), l('Weekly monitoring and feedback summary', '每周监测与反馈汇总的时间'), l('~3.5 h', '约 3.5 小时')],
    related: ['/services/social/', '/services/cross-border-ecommerce/', '/services/b2c/', '/insights/'],
  },
];

for (const p of platforms) {
  inputs.push({
    slug: 'social/' + p.slug, group: 'platform',
    name: p.name,
    card: p.card,
    metaTitle: { en: p.name.en + ' Automation Workflows for Content, Comments & Leads | JumpFDE', zh: p.name.zh + '自动化工作流：内容、评论与线索｜JumpFDE' },
    metaDesc: { en: p.name.en + ' automation workflows: ' + p.focus.en + ', with human review before publishing or replying.', zh: p.name.zh + '自动化工作流：' + p.focus.zh + '，发布或回复前保留人工审核。' },
    h1: { en: p.name.en + ' automation workflows', zh: p.name.zh + '自动化工作流' },
    lead: { en: p.context.en + ' JumpFDE builds workflows for ' + p.focus.en + ', and a person approves anything that is published or sent.', zh: p.context.zh + 'JumpFDE 围绕' + p.focus.zh + '搭建工作流，任何发布或发送的内容都由人工确认。' },
    definition: { en: p.name.en + ' automation means using AI workflows to prepare the routine work around the account: ' + p.focus.en + '. The workflow drafts and sorts; the team decides what is published, sent or followed up. It respects platform rules and avoids fake engagement.', zh: p.name.zh + '自动化，是用 AI 工作流准备账号周边的常规工作：' + p.focus.zh + '。工作流负责起草和分拣，发布、发送或跟进什么由团队决定。整个过程遵守平台规则，不做虚假互动。' },
    pains: p.pains.map(([t, b]) => c(t, b)),
    flows: p.flows.map(([t, b, k]) => c(t, b, k)),
    inputs: p.inputs, outputs: p.outputs, review: p.review,
    metrics: [
      { value: p.metric[0], label: p.metric[1] },
      { value: l('Example benchmark', '示例基准'), label: l('Illustrative figures for planning, not measured client results', '用于规划的示意数字，并非客户实测结果') },
      { value: p.metric[2], label: { en: 'Illustrative weekly hours saved on ' + p.name.en + ' operations', zh: '示意每周在' + p.name.zh + '运营上节省的工时' } },
    ],
    faqs: commonFaq(p.name),
    related: p.related,
    audience: { en: p.name.en + ' social media teams', zh: p.name.zh + '社媒运营团队' },
  });
}

export interface ServiceEntry { slug: string; group: SvcInput['group']; name: L; card: L; path: string }

export const serviceEntries: ServiceEntry[] = inputs.map((s) => ({
  slug: s.slug,
  group: s.group,
  name: s.name,
  card: s.card,
  path: s.slug ? '/services/' + s.slug + '/' : '/services/',
}));

function hubBlocks(group: 'hub' | 'social-hub'): Block[] {
  const link = (s: SvcInput): Card => ({ title: s.name, body: s.card, href: s.slug ? '/services/' + s.slug + '/' : '/services/', footer: l('View service ↗', '查看服务 ↗') });
  if (group === 'social-hub') {
    return [
      { type: 'cards', eyebrow: l('Platforms', '平台'), title: l('Seven social platforms', '七大社媒平台'), cols: 3, items: inputs.filter((s) => s.group === 'platform').map(link) },
      { type: 'cards', eyebrow: l('Shared workflows', '通用工作流'), title: l('What social automation covers on every platform', '每个平台的社媒自动化都包含什么'), cols: 3, items: [
        c(l('Plan and draft', '策划与起草'), l('Topic research, calendars, captions, titles and script outlines prepared from product facts and past content.', '基于产品事实和过往内容准备选题调研、排期、文案、标题和脚本大纲。')),
        c(l('Sort and route', '分拣与分流'), l('Comments and messages grouped into questions, leads, complaints and noise, with leads passed to sales or support.', '把评论和消息分成问题、线索、投诉和无关内容，线索转给销售或客服。')),
        c(l('Review and report', '审核与报表'), l('Drafts queued for approval, plus weekly summaries of what performed and what to test next.', '草稿排队等待确认，并生成每周摘要，说明哪些内容表现好、下一步测试什么。')),
      ] },
      { type: 'checklist', eyebrow: l('Boundaries', '边界'), title: l('What we do not automate', '我们不会自动化的事情'), items: [
        l('Fake likes, follows, comments or views', '虚假点赞、关注、评论或播放'),
        l('Bulk unsolicited direct messages', '批量发送未经请求的私信'),
        l('Publishing or replying without the review you asked for', '未经你要求的审核就发布或回复'),
        l('Anything that breaks a platform’s rules', '任何违反平台规则的操作'),
      ] },
      delivery,
    ];
  }
  return [
    { type: 'cards', eyebrow: l('Audiences', '受众'), title: l('By audience', '按受众'), cols: 3, items: inputs.filter((s) => s.group === 'audience').map(link) },
    { type: 'cards', eyebrow: l('Business types', '业务类型'), title: l('By business type', '按业务类型'), cols: 3, items: inputs.filter((s) => s.group === 'business').map(link) },
    { type: 'cards', eyebrow: l('Social automation', '社媒自动化'), title: l('By social platform', '按社媒平台'), lead: l('Start from the social automation overview, or go straight to a platform.', '可以从社媒自动化总览开始，也可以直接进入某个平台。'), cols: 4, items: [link(inputs.find((s) => s.group === 'social-hub')!), ...inputs.filter((s) => s.group === 'platform').map(link)] },
    { type: 'cards', eyebrow: l('General services', '通用服务'), title: l('For the whole company', '面向整个公司'), cols: 2, items: inputs.filter((s) => s.group === 'general').map(link) },
    delivery,
  ];
}

export const servicePages: PageDef[] = inputs.map((s) => {
  const page = toPage(s);
  if (s.group === 'hub' || s.group === 'social-hub') {
    page.blocks = [
      { type: 'prose', eyebrow: l('Definition', '定义'), title: l('What these services cover', '这些服务具体做什么'), paragraphs: [s.definition] },
      ...hubBlocks(s.group),
      handover,
    ];
    page.faqs = commonFaq(s.group === 'hub' ? l('most teams', '大多数团队') : l('social teams', '社媒团队'));
    page.related = (s.group === 'hub'
      ? ['/capabilities/', '/cases/', '/compare/', '/resources/']
      : ['/services/', '/services/personal-team-ip/', '/cases/', '/insights/']
    ).map((p) => ({ title: l('', ''), desc: l('', ''), href: p }));
  }
  return page;
});
