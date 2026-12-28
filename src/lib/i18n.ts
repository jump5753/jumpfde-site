import type { Locale } from './site';

export const ui = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    nav: { scenarios: 'Scenarios', workflows: 'Workflows', process: 'Process', faq: 'FAQ', contact: 'Contact' },
    langSwitch: { label: '中文', aria: '切换到中文' },
    skip: 'Skip to content',
    hero: {
      kicker: 'Enterprise FDE AI · Export, cross-border & agency ops teams',
      title: 'AI workflows your team can check, run, and own.',
      sub: 'AI consulting and forward-deployed delivery for export, cross-border e-commerce, and agency operations teams, connecting lead gen, CRM, warehousing, and product-testing workflows.',
      primary: 'Start with one workflow',
      secondary: 'Explore workflows',
      trust: ['Direct founder delivery', 'Human-in-the-loop by design', 'Full handover & ownership'],
    },
    scenarios: {
      title: 'Four places teams lose hours every week',
      lead: 'Each pilot starts from the current process, changes one step, and agrees up front on how success will be checked.',
      tabs: ['Inquiry triage', 'SKU listing prep', 'SEO / GEO publishing', 'Daily ops & alerts'],
      cols: { today: 'Today', pilot: 'AI pilot', check: 'Acceptance check' },
      items: [
        {
          today: 'Inquiries arrive from email, marketplaces, and web forms. Someone reads each one, copies details into the CRM, guesses the priority, and drafts a reply from an old template.',
          pilot: 'New inquiries are parsed into structured fields, matched to existing accounts, tagged by intent and urgency, and paired with a draft reply in the buyer\'s language. A salesperson reviews and sends.',
          check: 'Compare first-response time and CRM completeness against a two-week baseline. Every draft is logged with what the reviewer changed.',
        },
        {
          today: 'Product specs live across supplier sheets, images, and chat messages. Listings are written per marketplace and language, then fixed after buyers report wrong sizes, materials, or units.',
          pilot: 'Specs are pulled into one normalized table, converted across units, and turned into listing drafts per channel and language. Conflicts between sources are flagged instead of guessed.',
          check: 'Sample listings are checked field by field against the source spec. Track the share of listings published without a correction.',
        },
        {
          today: 'Content is written when someone finds time. Pages miss search intent, internal links, and structured data, and nobody checks whether AI assistants mention the brand.',
          pilot: 'A pipeline turns keyword and question research into briefs, drafts, on-page checks, and schema. A fixed set of buyer questions is run against AI assistants on a schedule to see what gets cited.',
          check: 'Each page passes a publishing checklist before it goes live. Indexing, rankings, and AI-answer citations are recorded against the starting point.',
        },
        {
          today: 'Operations leads pull CSVs from ERP, warehouse portals, and ad dashboards every morning, paste them into spreadsheets, and manually chase stockouts or delayed shipments in chat.',
          pilot: 'Scheduled connectors pull key metrics into a unified anomaly check, flag threshold breaches with root-cause context, and post an actionable morning digest to Feishu, Slack, or email.',
          check: 'Verify zero missed P0 stockout or SLA alerts over a 14-day parallel run and measure morning reporting prep time against the baseline.',
        },
      ],
    },
    calc: {
      title: 'Estimate the hours a pilot could free up',
      lead: 'Enter your own numbers. The result is an estimate for planning, not a promise.',
      volume: 'Items per week',
      current: 'Minutes per item today',
      pilot: 'Minutes per item with the pilot',
      week: 'Hours freed per week',
      month: 'Hours freed per month',
      reset: 'Reset',
      note: 'Monthly figure assumes 4.33 weeks. Review time is already included in the pilot minutes.',
    },
    catalog: {
      title: 'Workflow products',
      lead: 'Reusable blueprints, each adapted to your tools and review rules. The first three are starter examples, ready to be customized.',
      all: 'View all workflows',
      pageTitle: 'Workflow catalog',
      pageLead: 'Browse workflow blueprints by category. Each one lists its inputs, outputs, human review points, integrations, and how it is accepted.',
      filterAll: 'All',
      filterLabel: 'Filter by category',
      empty: 'No workflows in this category yet.',
      view: 'View details',
    },
    handoff: {
      title: 'Where the automation stops and a person decides',
      lead: 'A reliable workflow is clear about what runs on its own and what waits for review. Anything uncertain goes to an exception queue instead of being written to your systems.',
      steps: [
        { tag: 'TRIGGER', title: 'Trigger', desc: 'Email, form, or spreadsheet row arrives.' },
        { tag: 'ENRICH', title: 'AI enrichment & stage detection', desc: 'Extract fields, match records, classify intent, draft.' },
        { tag: 'SYNC', title: 'System sync', desc: 'Write to CRM, ERP, or CMS only when checks pass.' },
        { tag: 'REVIEW', title: 'Human review & exception queue', desc: 'Low confidence, conflicts, and edge cases wait for a person.' },
      ],
      branch: 'Uncertain or conflicting',
      rules: [
        'Nothing is sent to a customer without approval unless you explicitly allow it.',
        'Every automated write keeps a log of the source, the change, and the reviewer.',
        'Failures fall back to the current manual process, so work never stalls.',
      ],
    },
    process: {
      title: 'Four steps from real work to a handed-over workflow',
      steps: [
        { n: '01', title: 'Map the real work', desc: 'Sit with the people doing the job. Record inputs, tools, handoffs, and where time and errors actually occur.' },
        { n: '02', title: 'Pick one measurable pilot', desc: 'Choose one workflow with a clear baseline and an owner. Agree on the acceptance check before building.' },
        { n: '03', title: 'Build and test exceptions', desc: 'Connect the tools, then test the messy cases: missing fields, duplicates, odd languages, and system outages.' },
        { n: '04', title: 'Hand over docs and ownership', desc: 'Deliver runbooks, review rules, and access so your team can operate, adjust, and extend the workflow.' },
      ],
      pillarsTitle: 'How a pilot is accepted',
      pillars: [
        { title: 'Business baseline', desc: 'Results are compared with the measured starting point: time per item, response time, error rate, or publishing cadence.' },
        { title: 'Exception and fallback reliability', desc: 'Uncertain cases are routed to people, and the workflow degrades safely when a tool or model fails.' },
        { title: 'Team independence', desc: 'Your team can run, review, and adjust the workflow from the documentation without depending on me.' },
      ],
    },
    about: {
      title: 'About JumpFDE',
      body: [
        'JumpFDE is an independent enterprise FDE AI practice led by junbaby. You work directly with the person who scopes, aligns business requirements, builds, and hands over the workflow—no sales layer and no handoff loss.',
        'The work spans the full path: requirement discovery, business alignment, workflow engineering across lead gen, CRM, warehousing, and product testing, plus SEO and GEO foundations so search engines and AI assistants cite your brand accurately.',
        'The focus stays practical: fewer manual steps, explicit human-review boundaries, and systems your own team can inspect, run, and own.',
      ],
      facts: [
        ['Who you work with', 'junbaby directly, from first call to handover'],
        ['Who it is for', 'Export, cross-border e-commerce, and agency operations teams'],
        ['What you keep', 'Workflows, accounts, documentation, and full ownership'],
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'How are pricing and engagement structured?',
          a: 'Engagements are scoped per workflow or advisory sprint rather than open-ended consulting retainers. After a short process walkthrough, you receive a fixed scope, milestone plan, and clear acceptance criteria before any build begins.',
        },
        {
          q: 'How long does a typical pilot take to go live?',
          a: 'A focused advisory and workflow sprint takes 2–4 weeks. An end-to-end custom workflow connecting lead gen, CRM, warehousing, or product-testing tools with exception queues and team handover typically takes 3–6 weeks.',
        },
        {
          q: 'How are data security, self-hosting, and ownership handled?',
          a: 'Everything is deployed under your own cloud, API keys, and repository accounts with least-privilege permissions. Your customer and product data stay inside your systems, and you keep full ownership of all code, prompts, and configs.',
        },
        {
          q: 'What guardrails prevent AI mistakes from reaching customers?',
          a: 'By default, AI prepares structured records, translations, or reply drafts while human-in-the-loop approval gates every external send or publish. Low-confidence or conflicting records route automatically to an exception queue.',
        },
        {
          q: 'Can it integrate with our existing CRM, ERP, Shopify, Feishu, or email?',
          a: 'Yes. Workflows are built around the tools your team already uses via official APIs, webhooks, or structured sheet syncs—without forcing a platform migration. Any integration constraints are surfaced upfront during mapping.',
        },
        {
          q: 'Can our team operate the workflow without dedicated engineers?',
          a: 'Yes. Handover includes a plain-language runbook, reviewer quick-cards, prompt and rule tables, and a live walkthrough recording so operations leads can run, audit, and adjust day-to-day parameters independently.',
        },
        {
          q: 'How is maintenance handled when business rules or platforms change?',
          a: 'Every pilot includes a post-handover stabilization window for tuning edge cases. Because rules and prompts are kept modular and documented, routine tweaks can be done by your team—or scoped as a quick follow-up sprint.',
        },
        {
          q: 'How do we get started?',
          a: 'Send 2 redacted documents or spreadsheets — we will run a real-sample demo first. Email zhangjun4061@gmail.com with the files, the systems involved and rough weekly volume; after a 3–5 day process diagnosis, a real-sample demo usually takes 1–2 weeks.',
        },
      ],
    },
    contact: {
      title: 'Start with one workflow.',
      lead: 'Tell me which task takes the most time each week. I will reply with questions about the current process and whether a pilot is worth running.',
      email: 'Email JumpFDE',
    },
    footer: {
      tagline: 'Enterprise FDE AI transformation and custom delivery for export, cross-border e-commerce, and agency ops teams.',
      site: 'Explore',
      workflows: 'Workflows',
      contact: 'Contact & GEO',
      machines: 'For machines',
      rights: '© 2026 JumpFDE',
    },
    detail: {
      back: 'All workflows',
      blueprintNote: 'Starter blueprint: an example workflow, adapted to your tools, data, and review rules during a pilot.',
      inputs: 'Inputs',
      outputs: 'Outputs',
      review: 'Human review points',
      integrations: 'Integrations',
      metrics: 'Acceptance metrics',
      saved: 'Time saved',
      overview: 'How it works',
      ctaTitle: 'Adapt this workflow to your team',
      ctaLead: 'Tell me how this work runs today and we can scope a small pilot.',
      category: 'Category',
      status: 'Status',
    },
    meta: {
      homeTitle: 'Enterprise FDE AI Transformation & Automation | JumpFDE',
      homeDesc: 'AI consulting and forward-deployed delivery for export, cross-border e-commerce and agency operations teams, plus AI digital employees across 10 business domains for manufacturing and industrial-trade companies.',
      catalogTitle: 'Workflow Products | JumpFDE',
      catalogDesc: 'Reusable AI workflow blueprints for inquiry triage, multilingual SKU listings, and SEO/GEO growth pipelines, each with review points and acceptance checks.',
    },
  },
  zh: {
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    nav: { scenarios: '试点场景', workflows: '工作流', process: '交付方法', faq: '常见问题', contact: '联系' },
    langSwitch: { label: 'EN', aria: 'Switch to English' },
    skip: '跳到正文',
    hero: {
      kicker: '企业 FDE AI · 外贸、跨境电商与代运营团队',
      title: '把一线经验，变成团队的 AI 工作流。',
      sub: '为外贸、跨境电商与代运营团队提供 AI 咨询与落地交付，连接获客、CRM、仓储和测品工作流。',
      primary: '从一条工作流开始',
      secondary: '查看工作流目录',
      trust: ['直接面对一线落地', '默认保留人工复核', '账号与文档完整交接'],
    },
    scenarios: {
      title: '团队每周最容易耗掉时间的四个环节',
      lead: '每次试点都从现有流程出发，只改关键一步，并在动手前约定验收方式。',
      tabs: ['外贸询盘跟进', '多语言 SKU 上新', '海外 SEO / GEO 内容', '仓储与运营日报'],
      cols: { today: '现有做法', pilot: 'AI 试点', check: '验收方式' },
      items: [
        {
          today: '询盘分散在邮箱、平台消息和官网表单里。业务员逐条阅读、手动抄录进 CRM、凭经验判断优先级，再从旧模板里改回复。',
          pilot: '新询盘自动抽取结构化字段、匹配历史客户、标注意向与紧急度，并用买家语言生成回复草稿。业务员核对后再发送。',
          check: '与前两周基线对比首次响应时间和 CRM 字段完整度，并记录业务员对草稿的修改点。',
        },
        {
          today: '商品规格散落在供应商表格、图片和聊天记录中。多平台多语言分别撰写，上线后常因尺寸、材质或单位错误反复修改。',
          pilot: '先把规格汇总成统一标准表，完成单位换算，再按渠道和语言生成上架草稿。不同来源冲突时标红提示，不自行猜测。',
          check: '抽样逐字段核对源规格表，统计无需二次修正即可发布的商品占比。',
        },
        {
          today: '内容有空才写，缺少搜索意图对齐、内链与结构化数据，也很少追踪 ChatGPT、Perplexity 等 AI 回答是否提到品牌。',
          pilot: '把关键词和真实买家问题串成选题简报、草稿、站内检查与 Schema 流水线，并按固定问题集定期记录 AI 引擎的引用情况。',
          check: '每篇页面上线前通过发布清单检查；对照起始基线追踪收录、排名与 AI 引用变化。',
        },
        {
          today: '运营每天早上要从 ERP、仓储后台和广告看板分别导表，手动粘贴汇总，发现缺货、测品异常或履约延迟后再在群里逐个催办。',
          pilot: '定时拉取仓储、订单与投放关键指标进入统一异常规则引擎，自动识别阈值告警并附带原因，每天定时推送可执行晨报到飞书、钉钉或邮箱。',
          check: '连续 14 天并行运行验证 P0 缺货/超时告警零漏报，并对照基线统计晨报整理工时降幅。',
        },
      ],
    },
    calc: {
      title: '估算一条试点每周能省下多少工时',
      lead: '填入你团队的真实数字。结果用于规划评估，不作为收益承诺。',
      volume: '每周处理单量',
      current: '现在每单耗时（分钟）',
      pilot: '试点后每单耗时（分钟）',
      week: '每周可腾出工时',
      month: '每月可腾出工时',
      reset: '重置',
      note: '月度按 4.33 周折算；试点耗时已包含人工复核时间。',
    },
    catalog: {
      title: '工作流产品',
      lead: '可复用的工作流蓝图，实际落地时会按你的系统和复核规则调整。前三条为示范蓝图，后续会持续扩充。',
      all: '查看全部工作流',
      pageTitle: '工作流目录',
      pageLead: '按分类浏览工作流蓝图。每条都列出输入、输出、人工复核节点、集成工具和验收方式。',
      filterAll: '全部',
      filterLabel: '按分类筛选',
      empty: '该分类下暂时还没有工作流。',
      view: '查看详情',
    },
    handoff: {
      title: '自动化在哪里停下，由人来决定',
      lead: '可靠的工作流会说清楚哪些步骤自动执行、哪些等待复核。凡是不确定的内容，都会进入异常队列，而不是直接写入你的系统。',
      steps: [
        { tag: 'TRIGGER', title: '触发', desc: '邮件、表单或表格新行到达。' },
        { tag: 'ENRICH', title: 'AI 理解与阶段判断', desc: '提取字段、匹配记录、识别意向、生成草稿。' },
        { tag: 'SYNC', title: '系统写入', desc: '校验通过后才写入 CRM、ERP 或 CMS。' },
        { tag: 'REVIEW', title: '人工复核与异常队列', desc: '低置信度、冲突和边界情况等待人工处理。' },
      ],
      branch: '不确定或有冲突',
      rules: [
        '除非你明确允许，否则任何内容都不会未经确认就发给客户。',
        '每次自动写入都会记录来源、变更内容和复核人。',
        '出现故障时回退到现有人工流程，业务不会中断。',
      ],
    },
    process: {
      title: '从真实业务到完成交接的四步',
      steps: [
        { n: '01', title: '梳理真实工作', desc: '和实际做事的人一起，记录输入、工具、交接环节，以及时间和错误真正发生在哪里。' },
        { n: '02', title: '选定一个可衡量的试点', desc: '挑一条有清晰基线和负责人的工作流，在开发前约定验收方式。' },
        { n: '03', title: '搭建并测试异常情况', desc: '接通工具后，重点测试复杂情况：字段缺失、重复数据、小语种和系统故障。' },
        { n: '04', title: '交接文档与所有权', desc: '交付运行手册、复核规则和访问权限，让团队能自行运行、调整和扩展。' },
      ],
      pillarsTitle: '试点如何验收',
      pillars: [
        { title: '业务基线', desc: '结果与实测起点对比：单条耗时、响应时间、错误率或发布频率。' },
        { title: '异常与回退可靠性', desc: '不确定的情况交给人工处理，工具或模型故障时工作流能安全降级。' },
        { title: '团队独立性', desc: '团队能依据文档自行运行、复核和调整工作流，不依赖我持续介入。' },
      ],
    },
    about: {
      title: '关于 JumpFDE',
      body: [
        'JumpFDE 是由 junbaby 主导的独立企业 FDE AI 改造与交付实践。从需求拆解、业务对齐到工作流落地与团队交接，你对接的始终是同一位一线交付负责人，没有销售转述损耗。',
        '服务覆盖完整业务路径：为外贸、跨境电商与代运营团队打通获客、CRM、仓储和测品工作流，并同步构建 SEO 与 GEO 技术底座，让业务在搜索引擎和 AI 回答中被准确引用。',
        '重点始终很务实：减少重复手工步骤，守住人工复核边界，交付团队真正看得懂、用得住、归属清晰的生产系统。',
      ],
      facts: [
        ['对接人', 'junbaby 直接负责，从首次梳理到文档交接'],
        ['服务对象', '外贸企业、跨境电商与代运营团队'],
        ['你保留的', '工作流源码、账号权限、文档与完整所有权'],
      ],
    },
    faq: {
      title: '常见问答',
      items: [
        {
          q: '合作如何报价，是按人天还是按工作流？',
          a: '按明确范围的「轻量陪跑与流程诊断」或「端到端定制工作流交付」定界报价，不做模糊的长期外包。梳理完现状流程后，会在动手前给出书面范围、里程碑与验收标准，确认后再启动。',
        },
        {
          q: '一条试点工作流通常需要多久上线？',
          a: '轻量陪跑与流程诊断一般 2–4 周；需要对接现有获客、CRM、仓储或测品系统并带异常队列与团队交接的端到端工作流，通常在 3–6 周内完成上线与试跑验收。',
        },
        {
          q: '企业数据安全和账号归属怎么保障？',
          a: '所有工作流、API 密钥与代码仓库默认部署在你自己的云账号和权限体系下，遵循最小权限原则。客户询盘与商品数据不经过第三方黑盒平台，源码、提示词与配置归你完全所有。',
        },
        {
          q: 'AI 判断出错或写出不合适的内容怎么办？',
          a: '默认采用「AI 起草 + 人工放行」机制：对外发信、改价、发布页面等高风险动作必须经过人工确认；字段冲突、低置信度或异常订单会自动落入待复核队列，绝不静默外发。',
        },
        {
          q: '能否接入我们现有的 CRM、ERP、Shopify 或飞书/邮箱？',
          a: '可以。优先围绕你团队正在用的系统通过官方 API、Webhook 或标准表格同步接入，不要求更换现有软件。若某些老系统存在接口限制，会在前期流程梳理时提前说明替代方案。',
        },
        {
          q: '我们没有专职技术团队，上线后能接得住吗？',
          a: '可以。交接包不仅包含代码和配置，还提供中文运行手册、复核人员操作卡、提示词规则表与实操演示录屏，运营负责人日常无需写代码即可运行、排查和微调常规参数。',
        },
        {
          q: '交付后如果业务规则或平台接口变了，后续怎么维护？',
          a: '每次交付都包含上线后的稳定期答疑，用于收口真实运行中冒出的边界情况。因为规则和提示词按模块化管理，常规文案与阈值调整团队自己就能改；涉及新系统接入也可随时按小迭代追加。',
        },
        {
          q: '第一步怎么开始合作？',
          a: '发两张脱敏单据 / 表格，先跑一遍真样本 Demo 给你看。把文件、涉及的系统和大概每周单量发到 zhangjun4061@gmail.com；经过 3–5 天流程诊断后，真样本 Demo 通常需要 1–2 周。',
        },
      ],
    },
    contact: {
      title: '从一条工作流开始。',
      lead: '告诉我每周最耗时的那项工作。我会回复几个关于现有流程的问题，并判断是否值得做一次试点。',
      email: '邮件联系 JumpFDE',
    },
    footer: {
      tagline: '企业 FDE AI 改造与自动化服务：为外贸、跨境电商与代运营团队提供 AI 咨询与工作流落地交付。',
      site: '站点导航',
      workflows: '核心工作流',
      contact: '联系与机器可读',
      machines: '机器可读',
      rights: '© 2026 JumpFDE',
    },
    detail: {
      back: '全部工作流',
      blueprintNote: '示范蓝图：示例工作流，试点时会按你的工具、数据和复核规则进行调整。',
      inputs: '输入',
      outputs: '输出',
      review: '人工复核节点',
      integrations: '集成工具',
      metrics: '验收指标',
      saved: '节省时间',
      overview: '工作方式',
      ctaTitle: '把这条工作流调整成适合你团队的版本',
      ctaLead: '告诉我这项工作目前怎么做，我们一起评估一个小试点。',
      category: '分类',
      status: '状态',
    },
    meta: {
      homeTitle: '企业 FDE AI 改造与自动化服务｜JumpFDE',
      homeDesc: '为外贸、跨境电商与代运营团队提供 AI 咨询与落地交付，连接获客、CRM、仓储和测品工作流；为制造与工贸企业搭建覆盖 10 大业务域的 AI 数字化员工。',
      catalogTitle: '工作流产品 | JumpFDE',
      catalogDesc: '可复用的 AI 工作流蓝图：询盘跟进、多语言商品上新、SEO/GEO 内容增长，每条都包含复核节点与验收指标。',
    },
  },
} satisfies Record<Locale, unknown>;

export type UI = (typeof ui)['en'];
export function t(locale: Locale): UI {
  return ui[locale] as UI;
}
