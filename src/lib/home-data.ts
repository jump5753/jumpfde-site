import type { Locale } from './site';

export function getHomeData(locale: Locale) {
  const zh = locale === 'zh';

  const guideTitle = zh ? '页面导览' : 'Page Guide';
  const guideItems = zh
    ? [
        { id: 'workflows', num: '01', label: '核心工作流' },
        { id: 'benchmarks', num: '02', label: '场景样例与试算' },
        { id: 'services', num: '03', label: '更多服务与边界' },
        { id: 'workbenches', num: '04', label: '企业工作台演示' },
        { id: 'chain-about', num: '05', label: '业务链路与关于' },
        { id: 'delivery', num: '06', label: '交付与验收标准' },
        { id: 'engagement', num: '07', label: '合作方式与问答' },
      ]
    : [
        { id: 'workflows', num: '01', label: 'Core Workflows' },
        { id: 'benchmarks', num: '02', label: 'Benchmarks & ROI' },
        { id: 'services', num: '03', label: 'Services & Handoff' },
        { id: 'workbenches', num: '04', label: 'Workbenches' },
        { id: 'chain-about', num: '05', label: 'Chain & About' },
        { id: 'delivery', num: '06', label: 'Delivery & QA' },
        { id: 'engagement', num: '07', label: 'Engagement & FAQ' },
      ];

  const L = zh
    ? {
        eyebrow: '企业 FDE AI · 外贸、跨境电商与代运营团队',
        h1a: '把一线经验，',
        h1b: '变成团队的 AI 工作流。',
        lead: '为外贸、跨境电商与代运营团队提供 AI 咨询与落地交付，连接获客、CRM、仓储和测品工作流。',
        cta1: '体验三条工作流',
        cta2: '聊聊你的业务',
        shortcuts: [
          { num: '01', label: '外贸询盘与 CRM', href: '#wf-inquiry-crm-handoff' },
          { num: '02', label: '多语言 SKU 上新', href: '#wf-multilingual-sku-listing' },
          { num: '03', label: '海外 SEO / GEO 获客', href: '#wf-seo-geo-growth-pipeline' },
        ],
        subLinks: [
          { label: '试算每周工时 ↓', href: '#calculator' },
          { label: '查看更多服务 ↓', href: '#services' },
          { label: '合作方式与问答 ↓', href: '#engagement' },
        ],
        wfEyebrow: '01 / 核心工作流',
        wfTitle: '从外贸询盘、多语言上新，到海外搜索获客。',
        wfLead: '每条示范工作流都按真实交付口径写清输入来源、系统写入与人工复核节点；可直接在卡片内切换预览「输入 / 输出 / 复核」状态。',
        wfAll: '查看全部工作流',
        wfDetail: '查看完整规格 →',
        benchEyebrow: '02 / 场景样例与工时试算',
        benchTitle: '先看典型场景示例基准，再算你自己的工时账。',
        benchLead: '以下三组指标均为试点规划用的典型示例基准（非特定客户背书），实际验收以你团队动手前实测的两周基线为准。',
        benchStripLabel: '工作流输出切片示例 · 均可按现有系统字段定制',
        calcSubTitle: '同一个团队，每周能腾出多少时间？',
        calcSubLead: '切换四个高频场景对照原流程与试点做法，再调整单量与耗时（试点耗时已包含人工复核与返工）。',
        lblToday: '原流程 · Today',
        lblPilot: 'AI 试点 · Pilot',
        lblCheck: '如何验收 · Check',
        calcRightTitle: '示例试算 · 可修改',
        calcReset: '恢复示例',
        calcVol: '每周处理单量',
        calcCur: '原流程单均耗时（分钟）',
        calcPil: '试点单均耗时，含复核（分钟）',
        calcBarCur: '原流程',
        calcBarPil: 'AI 试点',
        calcHoursUnit: '小时',
        calcSavedPrefix: '每周可腾出',
        calcMonthPrefix: '月度折算',
        calcPerPrefix: '单均节省',
        calcMinUnit: '分钟',
        calcExtraPrefix: '按试点速度，每周可多完成',
        calcExtraSuffix: '个同类任务',
        calcNote: '公式：单量 ×（原流程 − 试点）÷ 60；月度按 4.33 周折算。示例仅供规划试算，数据仅在本页计算。',
        calcWarn: '试点单均耗时不低于原流程，当前参数下暂无可释放工时，建议核对是否把复核与返工计入了试点耗时。',
        svcEyebrow: '03 / 更多服务与交接边界',
        svcTitle: '围绕现有系统做增量改造，而不是推倒重来。',
        svcLead: '按业务板块切换查看输入、AI 规则引擎与双路输出路径；下方同步展示每条工作流默认遵守的四节点人机交接边界。',
        svcBestForLabel: '适合团队',
        svcBestFor: [
          { title: '外贸出口与 B2B 工厂', desc: '多渠道询盘分散、报价依赖老业务、CRM 录入滞后' },
          { title: '跨境电商与多站点卖家', desc: '多语种上新返工高、测品节奏慢、仓储与广告数据割裂' },
          { title: '品牌代运营与增长团队', desc: '同时服务多店铺/多品牌，需要标准化复核与可复制交付' },
        ],
        handoffSubTitle: 'AI 负责整理和起草，关键决定留给人。',
        handoffSubLead: '每条工作流都拆成四个清晰节点：点击任一节点，查看输入输出、失败降级路径与人工放行规则。',
        wbEyebrow: '04 / 更多企业工作台演示',
        wbTitle: '不是聊天框，而是直接嵌进日常业务的操作台。',
        wbLead: '以下四个交互界面切片展示 JumpFDE 如何把获客、CRM、测品与仓储告警落成团队一眼看懂的工作台。',
        wbFooterNote: '所有工作台均部署在你自己的云账号与权限体系下，可直接接入飞书、钉钉、邮箱或现有后台。',
        wbFooterCta: '预约定制工作台演示 →',
        chainEyebrow: '05 / 业务链路五环节与关于 JumpFDE',
        chainTitle: '从前端获客到仓储复盘，看清 AI 做什么、人管什么。',
        chainLead: '点击下方任意业务环节，查看该节点的自动化动作、人工决策边界以及对接系统。',
        chainAiLabel: 'AI 自动处理',
        chainHumanLabel: '人工把关与决策',
        chainSysLabel: '常见对接系统',
        chainOutLabel: '交接产物',
        aboutSubEyebrow: '关于 JumpFDE · 独立 FDE 实践',
        aboutTitle: '不止写代码，而是对一条业务流程的端到端结果负责。',
        aboutGeoDef: '企业 FDE AI（前沿部署工程）改造，是指工程师直接深入企业真实业务流，将获客、CRM、仓储与测品等跨系统手工步骤转化为带人工复核边界的生产级 AI 工作流，并把源码、账号权限与运行手册完整交接给团队。',
        aboutP1: 'JumpFDE 由独立前沿部署工程师 junbaby 发起，不设销售转述层，从前期需求拆解、业务对齐到开发上线与 SEO/GEO 增长全程直接交付。',
        aboutStackLabel: '常用交付与集成栈（无虚构客户 Logo）',
        methodEyebrow: '06 / 交付方法与验收标准',
        methodTitle: '从梳理现状，到团队独立接手。',
        methodLead: '点击展开每一步的交付动作与周期；下方列出上线前必须通过的三项验收支柱与完整交接包样例。',
        methodCta: '预约试点沟通',
        accTitle: '上线前，一起验收这三件事。',
        accDrawerBtn: '展开查看试点验收清单与交接包样例',
        accDrawerClose: '收起交接包样例',
        engEyebrow: '07 / 合作方式与常见问答',
        engTitle: '先小范围跑通一条，再决定要不要扩大。',
        engLead: '提供两种清晰定界的合作方式，并附通用 SaaS、传统外包与企业 FDE AI 交付的直接对照。',
        cmpTitle: '选型对照：通用 SaaS vs 传统外包 vs JumpFDE FDE AI',
        cmpLead: '方便业务与采购负责人在一分钟内判断哪种方式更贴合当前阶段。',
        cmpCols: ['对比维度', '通用 SaaS 工具', '传统软件外包', 'JumpFDE 企业 FDE AI'],
        faqTitle: '上线前最常问的八个问题。',
        faqLead: '关于报价方式、交付周期、数据安全、人工复核与团队交接，这里直接说清楚。',
      }
    : {
        eyebrow: 'Enterprise FDE AI · Export, cross-border & agency ops teams',
        h1a: 'Turn frontline know-how',
        h1b: 'into team AI workflows.',
        lead: 'AI consulting and forward-deployed delivery for export, cross-border e-commerce, and agency operations teams, connecting lead gen, CRM, warehousing, and product-testing workflows.',
        cta1: 'Explore three workflows',
        cta2: 'Discuss your process',
        shortcuts: [
          { num: '01', label: 'Inquiry & CRM Triage', href: '#wf-inquiry-crm-handoff' },
          { num: '02', label: 'Multilingual SKU Prep', href: '#wf-multilingual-sku-listing' },
          { num: '03', label: 'SEO / GEO Growth', href: '#wf-seo-geo-growth-pipeline' },
        ],
        subLinks: [
          { label: 'Estimate weekly hours ↓', href: '#calculator' },
          { label: 'Explore service tracks ↓', href: '#services' },
          { label: 'Engagement & FAQ ↓', href: '#engagement' },
        ],
        wfEyebrow: '01 / Core Workflows',
        wfTitle: 'From export inquiries and SKU listings to SEO & GEO.',
        wfLead: 'Every starter blueprint specifies inputs, system writes, and human approval gates. Toggle Input / Output / Review right inside each card.',
        wfAll: 'Browse all workflows',
        wfDetail: 'Inspect full blueprint →',
        benchEyebrow: '02 / Scenario Benchmarks & ROI Calculator',
        benchTitle: 'Inspect example scenario benchmarks, then model your own hours.',
        benchLead: 'The three headline figures below are illustrative planning benchmarks (not customer testimonials). Real pilots are accepted against your own two-week baseline.',
        benchStripLabel: 'Example workflow output snapshots · tailored to your exact fields',
        calcSubTitle: 'How many hours could the same team free up each week?',
        calcSubLead: 'Switch across four operational scenarios to compare today vs. pilot, then dial in your real weekly volume and review-inclusive minutes.',
        lblToday: 'Today',
        lblPilot: 'AI Pilot',
        lblCheck: 'Acceptance check',
        calcRightTitle: 'Illustrative · Editable',
        calcReset: 'Reset defaults',
        calcVol: 'Weekly item volume',
        calcCur: 'Current minutes per item',
        calcPil: 'Pilot minutes per item (incl. review)',
        calcBarCur: 'Today',
        calcBarPil: 'AI Pilot',
        calcHoursUnit: 'hrs',
        calcSavedPrefix: 'Estimated weekly savings',
        calcMonthPrefix: 'Monthly equivalent',
        calcPerPrefix: 'Saved per item',
        calcMinUnit: 'min',
        calcExtraPrefix: 'At pilot speed, your team can complete',
        calcExtraSuffix: 'more items weekly',
        calcNote: 'Formula: volume × (today − pilot) ÷ 60; monthly assumes 4.33 weeks. Planning estimate only; calculated locally in your browser.',
        calcWarn: 'Pilot time is not lower than today, so no hours are freed under these inputs. Check whether review and rework are counted consistently.',
        svcEyebrow: '03 / Service Tracks & Handoff Boundary',
        svcTitle: 'Upgrade around your current stack instead of ripping it out.',
        svcLead: 'Switch service tracks to see inputs, AI rule engines, and dual outputs; below it sits the 4-node human-in-the-loop boundary enforced on every build.',
        svcBestForLabel: 'Best for',
        svcBestFor: [
          { title: 'Export & B2B Trading Teams', desc: 'Inquiries scattered across mail/forms, quoting tied to senior reps, delayed CRM updates' },
          { title: 'Cross-Border & Multi-Store Sellers', desc: 'High multilingual listing rework, slow product-testing cycles, split ERP/warehouse data' },
          { title: 'Agency & Brand Ops Teams', desc: 'Managing multiple storefronts that need repeatable review gates and auditable delivery' },
        ],
        handoffSubTitle: 'AI handles parsing and drafting. People keep the sign-off.',
        handoffSubLead: 'Every workflow breaks into four explicit nodes. Click any node to inspect inputs, outputs, fallback rules, and approval gates.',
        wbEyebrow: '04 / Enterprise Workbench Gallery',
        wbTitle: 'Not another chat box—focused workbenches wired to real ops.',
        wbLead: 'Four interface previews showing how JumpFDE turns lead gen, CRM, product-testing, and warehouse alerts into consoles operators can trust.',
        wbFooterNote: 'Every workbench runs under your own cloud accounts and permissions, syncing with Feishu, Slack, email, or existing back-office systems.',
        wbFooterCta: 'Request a tailored demo →',
        chainEyebrow: '05 / 5-Stage Business Chain & About JumpFDE',
        chainTitle: 'From acquisition to warehousing review: what AI runs vs. what humans own.',
        chainLead: 'Click any stage in the chain to inspect automated tasks, human sign-off boundaries, connected systems, and handover artifacts.',
        chainAiLabel: 'AI Automates',
        chainHumanLabel: 'Humans Own',
        chainSysLabel: 'Typical Systems',
        chainOutLabel: 'Stage Artifact',
        aboutSubEyebrow: 'About JumpFDE · Independent FDE Practice',
        aboutTitle: 'Beyond coding—accountable for end-to-end workflow outcomes.',
        aboutGeoDef: 'Enterprise FDE AI (Forward-Deployed Engineering) embeds directly into a company’s real operations to convert manual lead gen, CRM, warehousing, and product-testing steps into human-reviewed AI workflows—handed over with full source code, account ownership, and runbooks.',
        aboutP1: 'Led directly by junbaby, JumpFDE removes sales-to-delivery translation loss by combining requirement discovery, business alignment, workflow engineering, and SEO/GEO visibility in one direct partnership.',
        aboutStackLabel: 'Delivery & Integration Stack (zero fabricated client logos)',
        methodEyebrow: '06 / Delivery Method & Acceptance',
        methodTitle: 'From mapping real work to full team ownership.',
        methodLead: 'Click any step in the delivery accordion to inspect actions and timelines; below are the three acceptance pillars and an expandable handover package preview.',
        methodCta: 'Book a pilot call',
        accTitle: 'Three things we verify together before go-live.',
        accDrawerBtn: 'Inspect acceptance checklist & sample handover package',
        accDrawerClose: 'Hide sample handover package',
        engEyebrow: '07 / Engagement Models & FAQ',
        engTitle: 'Prove one workflow first, then decide what comes next.',
        engLead: 'Two clearly scoped engagement models, plus a direct comparison against generic SaaS and traditional custom development.',
        cmpTitle: 'Model Comparison: Generic SaaS vs. Traditional Outsourcing vs. JumpFDE FDE AI',
        cmpLead: 'A concise reference for business and procurement leads evaluating delivery options.',
        cmpCols: ['Dimension', 'Generic SaaS', 'Traditional Outsourcing', 'JumpFDE Enterprise FDE AI'],
        faqTitle: 'Eight questions teams ask before starting.',
        faqLead: 'Clear answers on pricing structure, delivery timeline, data security, human guardrails, and team handover.',
      };

  const wfCards = zh
    ? [
        {
          slug: 'inquiry-crm-handoff',
          badge: '01 · 询盘与 CRM',
          metric: '示例 · 首响草稿 < 2 分钟',
          title: '外贸询盘跟进与 CRM 交接',
          steps: [
            { title: '多渠道收集', desc: '汇总邮箱、表单和社媒询盘，抽取公司、品类、MOQ 与交期。' },
            { title: 'CRM 查重匹配', desc: '比对历史客户与报价记录，识别高意向、老客复购与异常单。' },
            { title: '多语回复草稿', desc: '按买家语言生成报价澄清草稿，写入 CRM 待业务确认发送。' },
          ],
          tabs: [
            {
              label: '输入',
              head: '原始询盘 · 邮箱 / 表单',
              status: '已抽取 7 字段',
              rows: [
                { k: '买家', v: 'Nordic Home GmbH · 德国' },
                { k: '需求', v: '铝制支架 3,000 件 · FOB 宁波' },
                { k: '渠道', v: '官网表单 + 附件规格 PDF' },
              ],
            },
            {
              label: '输出',
              head: 'CRM 线索 + 德语回复草稿',
              status: '待人工放行',
              rows: [
                { k: 'CRM 查重', v: '新线索 · 自动建档并关联品类' },
                { k: '意向评分', v: '高意向（含数量与交期）' },
                { k: '草稿状态', v: '德语澄清邮件已就绪 · 未发送' },
              ],
            },
            {
              label: '复核',
              head: '人工把关与异常队列',
              status: '人工确认后外发',
              rows: [
                { k: '必审项', v: '阶梯单价与打样交期确认' },
                { k: '异常拦截', v: '缺目的地港 → 标黄提醒补充' },
                { k: '审计日志', v: '记录业务修改点，反哺模板' },
              ],
            },
          ],
        },
        {
          slug: 'multilingual-sku-listing',
          badge: '02 · 上新与测品',
          metric: '示例 · 多站点同步校验',
          title: '多语言商品信息整理与 SKU 上新',
          steps: [
            { title: '规格标准化', desc: '清洗供应商表格与聊天碎片，统一尺码、材质与公英制单位。' },
            { title: '多语草稿生成', desc: '按站点规范生成英、德、日等标题、五点卖点与测品文案。' },
            { title: '冲突标红复核', desc: '数值矛盾或禁限词自动拦截，运营核对后一键同步上架。' },
          ],
          tabs: [
            {
              label: '输入',
              head: 'SKU-402 · 供应商原始规格',
              status: '3 份来源合并',
              rows: [
                { k: '尺寸', v: '24.5 × 12.0 cm（工厂表）' },
                { k: '材质', v: '铝合金 + 硅胶防滑垫' },
                { k: '目标站', v: 'US / DE / JP 三站点' },
              ],
            },
            {
              label: '输出',
              head: '三语 Listing + 单位换算',
              status: 'US / JP 就绪',
              rows: [
                { k: '美国站', v: '9.6 × 4.7 in · 五点卖点通过' },
                { k: '日本站', v: '24.5 × 12.0 cm · 敬语合规' },
                { k: '德国站', v: '待复核 1 处材质词冲突' },
              ],
            },
            {
              label: '复核',
              head: '冲突与合规检查清单',
              status: '1 项待确认',
              rows: [
                { k: '字段冲突', v: '包装净重 320g vs 350g（标红）' },
                { k: '禁限词', v: '0 命中 · 符合平台规范' },
                { k: '发布闸门', v: '运营勾选通过后写入店铺草稿' },
              ],
            },
          ],
        },
        {
          slug: 'seo-geo-growth-pipeline',
          badge: '03 · 获客与 GEO',
          metric: '示例 · 搜索 + AI 引用双检',
          title: '海外 SEO / GEO 内容增长管线',
          steps: [
            { title: '意图与问题聚类', desc: '从买家真实提问与词库产出中英双语选题简报与内链规划。' },
            { title: '结构化草稿生成', desc: '自动附带规范 Meta、hreflang、FAQ 与 JSON-LD 结构化数据。' },
            { title: '收录与 AI 引用巡检', desc: '发布前走技术清单，上线后定期记录 Google 与 AI 回答引用。' },
          ],
          tabs: [
            {
              label: '输入',
              head: '买家提问与关键词队列',
              status: '12 组意图聚类',
              rows: [
                { k: '核心词', v: 'B2B OEM supplier / FDE AI' },
                { k: '高频问', v: '如何评估试点 ROI 与数据安全' },
                { k: '目标语', v: 'English (/) + 中文 (/zh/)' },
              ],
            },
            {
              label: '输出',
              head: '双语发布包 + Schema 校验',
              status: '技术检查通过',
              rows: [
                { k: 'Meta / OG', v: '标题、描述与规范链接对齐' },
                { k: 'JSON-LD', v: 'Service + FAQPage 验证 0 错' },
                { k: 'GEO 入口', v: '同步写入 llms.txt 与目录' },
              ],
            },
            {
              label: '复核',
              head: '人工校对与 AI 引擎巡检',
              status: '周度追踪中',
              rows: [
                { k: '事实核验', v: '禁用无来源数据，人工终审发布' },
                { k: 'Google 收录', v: 'Sitemap 提交与 Canonical 巡检' },
                { k: 'AI 引用', v: '固定问题集抽测 ChatGPT/Perplexity' },
              ],
            },
          ],
        },
      ]
    : [
        {
          slug: 'inquiry-crm-handoff',
          badge: '01 · Sales & CRM',
          metric: 'Example · Draft < 2 min',
          title: 'Export Inquiry Triage & CRM Handoff',
          steps: [
            { title: 'Multi-channel intake', desc: 'Pull email, web form, and social inquiries into structured buyer, MOQ, and lead-time fields.' },
            { title: 'CRM deduplication', desc: 'Match existing accounts and quote history; flag high-intent buyers and anomalies.' },
            { title: 'Bilingual draft reply', desc: 'Generate a clarification draft in the buyer’s language and hold in CRM for rep sign-off.' },
          ],
          tabs: [
            {
              label: 'Input',
              head: 'Raw Inquiry · Mail / Web Form',
              status: '7 fields parsed',
              rows: [
                { k: 'Buyer', v: 'Nordic Home GmbH · Germany' },
                { k: 'Request', v: '3,000 aluminum stands · FOB Ningbo' },
                { k: 'Source', v: 'Web form + attached spec sheet' },
              ],
            },
            {
              label: 'Output',
              head: 'CRM Lead + German Reply Draft',
              status: 'Awaiting sign-off',
              rows: [
                { k: 'CRM Match', v: 'New account · auto-tagged by category' },
                { k: 'Priority', v: 'High intent (MOQ + target date)' },
                { k: 'Draft', v: 'German reply ready · never auto-sent' },
              ],
            },
            {
              label: 'Review',
              head: 'Human Gate & Exception Queue',
              status: 'Rep confirms send',
              rows: [
                { k: 'Required check', v: 'Tiered unit price & sample lead time' },
                { k: 'Flagged gap', v: 'Missing destination port → highlighted' },
                { k: 'Audit log', v: 'Rep edits logged to refine rules' },
              ],
            },
          ],
        },
        {
          slug: 'multilingual-sku-listing',
          badge: '02 · Catalog & Testing',
          metric: 'Example · Multi-site checks',
          title: 'Multilingual SKU Prep & Listing',
          steps: [
            { title: 'Normalize specs', desc: 'Merge supplier sheets and chat notes into one table with metric/imperial unit conversion.' },
            { title: 'Channel drafts', desc: 'Produce EN, DE, and JP titles, bullets, and product-testing copy per marketplace rule.' },
            { title: 'Conflict review', desc: 'Flag conflicting measurements or restricted claims before syncing to store drafts.' },
          ],
          tabs: [
            {
              label: 'Input',
              head: 'SKU-402 · Supplier Source Files',
              status: '3 sources merged',
              rows: [
                { k: 'Dimensions', v: '24.5 × 12.0 cm (factory sheet)' },
                { k: 'Material', v: 'Anodized aluminum + silicone pad' },
                { k: 'Markets', v: 'US / DE / JP storefronts' },
              ],
            },
            {
              label: 'Output',
              head: 'Localized Listings + Unit Sync',
              status: 'US / JP ready',
              rows: [
                { k: 'US Store', v: '9.6 × 4.7 in · 5 bullets validated' },
                { k: 'JP Store', v: '24.5 × 12.0 cm · tone check passed' },
                { k: 'DE Store', v: '1 material-term conflict queued' },
              ],
            },
            {
              label: 'Review',
              head: 'Conflict & Compliance Gate',
              status: '1 item to verify',
              rows: [
                { k: 'Spec conflict', v: 'Net weight 320g vs 350g (flagged)' },
                { k: 'Policy check', v: '0 restricted claims detected' },
                { k: 'Publish gate', v: 'Writes to store draft only after approval' },
              ],
            },
          ],
        },
        {
          slug: 'seo-geo-growth-pipeline',
          badge: '03 · Acquisition & GEO',
          metric: 'Example · Search + AI audit',
          title: 'SEO & GEO Growth Pipeline',
          steps: [
            { title: 'Intent & question map', desc: 'Cluster real buyer queries into bilingual content briefs and internal-link plans.' },
            { title: 'Structured publishing', desc: 'Attach Meta, hreflang, FAQ, and JSON-LD schema automatically on every draft.' },
            { title: 'Index & AI citation check', desc: 'Run pre-publish technical gates and scheduled citation checks across AI assistants.' },
          ],
          tabs: [
            {
              label: 'Input',
              head: 'Buyer Queries & Keyword Queue',
              status: '12 intent clusters',
              rows: [
                { k: 'Focus', v: 'Enterprise FDE AI / B2B workflows' },
                { k: 'Buyer Qs', v: 'Pilot ROI, data ownership, integrations' },
                { k: 'Locales', v: 'English (/) + Chinese (/zh/)' },
              ],
            },
            {
              label: 'Output',
              head: 'Bilingual Package + Schema',
              status: 'Checks passed',
              rows: [
                { k: 'Meta / OG', v: 'Title, description & canonical aligned' },
                { k: 'JSON-LD', v: 'Service + FAQPage valid (0 errors)' },
                { k: 'GEO feed', v: 'Synced to llms.txt & sitemap' },
              ],
            },
            {
              label: 'Review',
              head: 'Editorial Gate & Citation Radar',
              status: 'Weekly cadence',
              rows: [
                { k: 'Fact check', v: 'Zero unsupported claims; human publish' },
                { k: 'Search index', v: 'Sitemap & hreflang pairs verified' },
                { k: 'AI citations', v: 'Fixed prompt set tested on AI engines' },
              ],
            },
          ],
        },
      ];

  const benchmarks = zh
    ? [
        {
          tag: '示例基准 · 询盘与 CRM',
          metric: '2.5h → 12m',
          label: '首次回复草稿就绪时间（典型规划基准）',
          desc: '多渠道询盘自动结构化、CRM 查重并生成买家语种回复草稿，业务员只需核对价格与交期即可发出。',
          href: '/zh/workflows/inquiry-crm-handoff/',
          cta: '查看询盘工作流 →',
        },
        {
          tag: '示例基准 · 多语言上新与测品',
          metric: '-65%',
          label: '跨站点上新与参数校对返工工时',
          desc: '先把供应商散乱规格归一成标准表并完成单位换算，冲突字段标红交由运营确认，大幅减少上线后返工。',
          href: '/zh/workflows/multilingual-sku-listing/',
          cta: '查看上新工作流 →',
        },
        {
          tag: '示例基准 · 海外 SEO & GEO',
          metric: '3×',
          label: '每周可审核发布的双语结构化页面吞吐',
          desc: '把买家高频问题转为带 Schema、hreflang 与 llms.txt 同步的发布流水线，同时跟踪搜索引擎与 AI 引擎引用。',
          href: '/zh/workflows/seo-geo-growth-pipeline/',
          cta: '查看增长工作流 →',
        },
      ]
    : [
        {
          tag: 'Example Benchmark · Inquiry & CRM',
          metric: '2.5h → 12m',
          label: 'First-reply draft turnaround (planning benchmark)',
          desc: 'Multi-channel inquiries are parsed, matched against CRM records, and paired with localized reply drafts so reps only verify price and lead time.',
          href: '/workflows/inquiry-crm-handoff/',
          cta: 'Inspect inquiry workflow →',
        },
        {
          tag: 'Example Benchmark · SKU & Product Testing',
          metric: '-65%',
          label: 'Reduction in multilingual listing & spec rework',
          desc: 'Supplier sheets are normalized and unit-converted first, flagging conflicting values for operators before anything reaches a live storefront.',
          href: '/workflows/multilingual-sku-listing/',
          cta: 'Inspect listing workflow →',
        },
        {
          tag: 'Example Benchmark · SEO & GEO',
          metric: '3×',
          label: 'Weekly review-ready bilingual page throughput',
          desc: 'Real buyer questions feed a structured brief-to-schema pipeline with hreflang, llms.txt sync, and scheduled AI-assistant citation tracking.',
          href: '/workflows/seo-geo-growth-pipeline/',
          cta: 'Inspect growth workflow →',
        },
      ];

  const snapshots = zh
    ? [
        {
          kicker: '输出切片 01 · CRM 线索卡',
          title: '询盘结构化 + 德语澄清草稿',
          pill: '待业务放行',
          lines: [
            ['意向等级', 'A 类高意向 · 3,000 pcs'],
            ['CRM 查重', '无重复 · 自动关联五金类目'],
            ['人工动作', '核对 FOB 单价后一键发送'],
          ],
        },
        {
          kicker: '输出切片 02 · 三语差异校验',
          title: 'US / DE / JP 规格与单位核对表',
          pill: '1 处冲突标红',
          lines: [
            ['单位换算', '24.5 cm → 9.6 in (已验)'],
            ['材质校验', '铝材标号 6061 一致'],
            ['异常项', '包装毛重 320g vs 350g 待确认'],
          ],
        },
        {
          kicker: '输出切片 03 · GEO 引用巡检',
          title: 'Google 收录 + AI 回答可见度快照',
          pill: 'Schema 0 错误',
          lines: [
            ['结构化数据', 'Service + FAQPage 验证通过'],
            ['双语对齐', 'en / zh-Hans hreflang 闭环'],
            ['AI 引擎抽测', 'Perplexity / ChatGPT 定期留痕'],
          ],
        },
      ]
    : [
        {
          kicker: 'Snapshot 01 · CRM Lead Card',
          title: 'Structured Inquiry + Localized Draft',
          pill: 'Rep sign-off',
          lines: [
            ['Intent', 'Tier-A · 3,000 pcs · FOB Ningbo'],
            ['CRM Sync', 'New lead · linked to Hardware'],
            ['Human Gate', 'Verify unit price, then send'],
          ],
        },
        {
          kicker: 'Snapshot 02 · Spec Diff Table',
          title: 'US / DE / JP Unit & Field Check',
          pill: '1 conflict flagged',
          lines: [
            ['Units', '24.5 cm → 9.6 in (verified)'],
            ['Material', '6061 Aluminum consistent'],
            ['Flagged', 'Gross weight 320g vs 350g'],
          ],
        },
        {
          kicker: 'Snapshot 03 · GEO Radar',
          title: 'Search Index + AI Citation Snapshot',
          pill: '0 schema errors',
          lines: [
            ['JSON-LD', 'Service + FAQPage validated'],
            ['Locales', 'en / zh-Hans hreflang paired'],
            ['AI Audit', 'Scheduled Perplexity/ChatGPT checks'],
          ],
        },
      ];

  const calcDefaults = [
    { vol: 40, cur: 18, pil: 8 },
    { vol: 25, cur: 45, pil: 16 },
    { vol: 6, cur: 120, pil: 45 },
    { vol: 30, cur: 25, pil: 9 },
  ];

  const serviceTracks = zh
    ? [
        {
          tab: '获客与 CRM 增长',
          badge: 'Sales & Lead Gen',
          title: '把多渠道获客、询盘分拣与 CRM 跟进接成一条闭环。',
          desc: '针对外贸与 B2B 出口团队：打通官网表单、企业邮箱、社媒私信与 CRM，自动完成线索清洗、老客匹配、多语言首次回复草稿与超时未跟进提醒。',
          tags: ['多渠道询盘解析', 'CRM 自动查重建档', 'SEO + GEO 海外获客'],
          bullets: [
            '不更换现有 CRM / 邮箱，优先走官方 API 或 Webhook 同步',
            '高意向询盘实时推送飞书/钉钉，附上历史往来与建议回复',
            '同步搭建双语官网 SEO 与 GEO 结构化底座，持续引入精准线索',
          ],
          flow: {
            inputs: ['官网表单 / 询盘邮箱', '社媒私信 / 展会名单'],
            engine: 'AI 字段抽取 · 查重评分 · 多语起草',
            gate: '人工复核报价与交期',
            outputs: ['CRM 标准化线索库', '买家语种回复草稿'],
          },
        },
        {
          tab: '电商上新与测品运营',
          badge: 'Commerce & Product Testing',
          title: '把散乱的商品资料、多语种上新与测品反馈跑成标准化流水线。',
          desc: '针对跨境电商卖家与品牌代运营团队：统一供应商规格表、自动完成多语种 Listing 与卖点拆解，并汇总广告与评论数据辅助快速测品决策。',
          tags: ['多站点 SKU 上新', '评论与卖点提炼', '测品数据周报'],
          bullets: [
            '跨渠道公英制单位与材质术语自动校验，冲突直接标红',
            '聚合亚马逊/独立站评论与客诉，提炼差评归因与测品改进点',
            '支持代运营团队按店铺隔离规则库，新店铺复用同一套模板',
          ],
          flow: {
            inputs: ['供应商规格表 / 图库', '平台评论 / 测品广告'],
            engine: 'AI 规格归一 · 合规校验 · 卖点生成',
            gate: '运营核对冲突字段后上架',
            outputs: ['EN / DE / JP 店铺草稿', '测品归因与优化建议'],
          },
        },
        {
          tab: '仓储协同与内部自动化',
          badge: 'Warehousing & Internal Ops',
          title: '打通 ERP、仓储看板与日常运营汇报，提前拦截缺货与履约异常。',
          desc: '针对多仓多店铺的运营与供应链团队：定时拉取库存、在途、订单履约与异常工单，自动输出每日可执行晨报和分部门待办，减少人工导表催办。',
          tags: ['库存与断货预警', 'ERP / 仓储数据同步', '自动运营晨报'],
          bullets: [
            '把分散在 ERP、海外仓和表格里的数字聚合到同一异常看板',
            '设置安全库存与履约 SLA 阈值，触线即推送负责人并留痕',
            '所有脚本与定时任务部署在企业自有环境，支持一键暂停回退',
          ],
          flow: {
            inputs: ['ERP / 海外仓导出', '物流轨迹 / 订单异常'],
            engine: 'AI 阈值规则 · 异常归因 · 晨报汇总',
            gate: '异常工单分发负责人确认',
            outputs: ['飞书 / 钉钉每日晨报', '缺货与 SLA 预警队列'],
          },
        },
      ]
    : [
        {
          tab: 'Lead Gen & CRM',
          badge: 'Sales & Lead Gen',
          title: 'Connect multi-channel acquisition, inquiry triage, and CRM follow-ups.',
          desc: 'Built for export and B2B teams: unify web forms, mailboxes, and social DMs with your CRM to clean leads, match returning buyers, draft localized replies, and flag overdue follow-ups.',
          tags: ['Multi-channel parsing', 'CRM dedup & sync', 'SEO + GEO acquisition'],
          bullets: [
            'Works with your current CRM and mailboxes via official APIs or webhooks',
            'Routes Tier-A leads to Feishu, Slack, or email with history and reply drafts',
            'Pairs operational workflows with bilingual SEO & GEO foundations for steady inbound',
          ],
          flow: {
            inputs: ['Web forms / Shared inbox', 'Social DMs / Trade leads'],
            engine: 'AI Extraction · Dedup & Scoring · Drafting',
            gate: 'Rep verifies price & lead time',
            outputs: ['Clean CRM lead records', 'Localized reply drafts'],
          },
        },
        {
          tab: 'Commerce & Product Testing',
          badge: 'Commerce & Product Testing',
          title: 'Standardize multilingual SKU prep, listing QA, and product-testing loops.',
          desc: 'Built for cross-border sellers and agency ops teams: normalize supplier specs, generate compliant multi-market listings, and synthesize review & ad signals for faster testing.',
          tags: ['Multi-market SKU prep', 'Review & claim mining', 'Product-test digests'],
          bullets: [
            'Automatic metric/imperial conversion and restricted-claim checks with red-flag diffs',
            'Aggregates marketplace reviews and tickets into concrete product-test actions',
            'Per-brand rule libraries so agencies can scale safely across client storefronts',
          ],
          flow: {
            inputs: ['Supplier sheets / Assets', 'Store reviews / Ad tests'],
            engine: 'AI Normalization · Policy Check · Copy',
            gate: 'Operator clears flagged diffs',
            outputs: ['EN / DE / JP store drafts', 'Product-test insight brief'],
          },
        },
        {
          tab: 'Warehousing & Internal Ops',
          badge: 'Warehousing & Internal Ops',
          title: 'Wire ERP, warehouse feeds, and daily digests to catch stockouts early.',
          desc: 'Built for multi-warehouse operations teams: pull inventory, in-transit stock, and SLA breaches on a schedule, delivering actionable morning digests instead of manual CSV pasting.',
          tags: ['Stockout & SLA alerts', 'ERP / WMS sync', 'Automated daily digests'],
          bullets: [
            'Unifies ERP, overseas warehouse portals, and sheets into one exception feed',
            'Threshold alerts route directly to the right owner with root-cause context',
            'Deployed inside your own accounts with audit logs and one-click pause/fallback',
          ],
          flow: {
            inputs: ['ERP / Warehouse feeds', 'Carrier & SLA logs'],
            engine: 'AI Rules · Root-Cause Tagging · Summary',
            gate: 'Owner confirms exception action',
            outputs: ['Slack / Feishu morning brief', 'Stockout & SLA alert queue'],
          },
        },
      ];

  const handoffNodes = zh
    ? [
        {
          num: '01',
          tag: 'TRIGGER',
          title: '触发与收集',
          short: '邮件、表单、表格或 ERP 新记录到达',
          detail: '监听邮箱、官网表单、平台消息或定时拉取仓储/表格数据。只读入约定字段，附带原始来源链接与时间戳，不篡改上游记录。',
          ioIn: '原始邮件 / 表单 / 规格表 / 仓储导出',
          ioOut: '带来源 ID 的标准待处理事件',
          guard: '去重与频率限制，避免重复触发',
        },
        {
          num: '02',
          tag: 'AI ENRICH',
          title: 'AI 理解与补全',
          short: '抽取字段、查重匹配、判断意向并起草',
          detail: '按业务词典抽取结构化信息、换算单位、比对历史客户或规格，并生成多语回复或上架草稿。每条结果都会附带置信度与依据片段。',
          ioIn: '标准事件 + 历史规则与知识库',
          ioOut: '结构化字段 + 草稿 + 置信度标记',
          guard: '信息缺失或来源冲突时明确标红，不自行编造',
        },
        {
          num: '03',
          tag: 'DRAFT SYNC',
          title: '系统草稿写入',
          short: '仅写入草稿态，绝不静默发给客户',
          detail: '通过官方 API 把清洗后的字段和草稿写入 CRM、ERP 或店铺后台的「草稿 / 待审核」状态，同时记录完整写入日志，方便追溯与回滚。',
          ioIn: '通过校验的结构化数据包',
          ioOut: 'CRM / 店铺草稿记录 + 审计日志',
          guard: '仅开放最小权限，禁止未经批准的对外发送与上线',
        },
        {
          num: '04',
          tag: 'HUMAN GATE',
          title: '人工复核与异常队列',
          short: '低置信度、价格承诺与边界单留给人',
          detail: '凡涉及报价承诺、规格冲突、小语种疑难或接口报错，自动进入人工异常队列并通知负责人；系统故障时平滑退回原人工流程，业务不中断。',
          ioIn: '待确认草稿 / 冲突提醒 / 接口报错',
          ioOut: '人工确认放行 + 修改记录反哺规则',
          guard: '责任清晰可审计，业务零静默事故',
        },
      ]
    : [
        {
          num: '01',
          tag: 'TRIGGER',
          title: 'Trigger & intake',
          short: 'Email, form, sheet, or ERP record arrives',
          detail: 'Listens to shared inboxes, web forms, marketplace messages, or scheduled warehouse/sheet feeds. Captures only agreed fields with source links and timestamps.',
          ioIn: 'Raw email / form / spec sheet / WMS export',
          ioOut: 'Normalized event with source ID',
          guard: 'Idempotency & rate limits prevent duplicate runs',
        },
        {
          num: '02',
          tag: 'AI ENRICH',
          title: 'AI enrichment & drafting',
          short: 'Extract fields, dedup, score intent, draft',
          detail: 'Extracts structured fields against your taxonomy, converts units, matches CRM or catalog records, and prepares drafts with confidence tags and citations.',
          ioIn: 'Normalized event + business rules',
          ioOut: 'Structured payload + draft + confidence score',
          guard: 'Missing or conflicting values are flagged, never guessed',
        },
        {
          num: '03',
          tag: 'DRAFT SYNC',
          title: 'Draft-only system sync',
          short: 'Writes to draft status, never auto-sends',
          detail: 'Syncs validated fields and drafts to your CRM, ERP, or storefront in draft/review status via official APIs, logging every write for traceability.',
          ioIn: 'Validated structured payload',
          ioOut: 'CRM / store draft + audit log entry',
          guard: 'Least-privilege credentials; zero silent external sends',
        },
        {
          num: '04',
          tag: 'HUMAN GATE',
          title: 'Human review & exceptions',
          short: 'Pricing, conflicts & edge cases stay human',
          detail: 'Anything involving price commitments, spec conflicts, low confidence, or API errors routes to the exception queue and falls back safely to manual handling.',
          ioIn: 'Pending drafts / conflicts / API alerts',
          ioOut: 'Approved release + edit feedback loop',
          guard: 'Full accountability with zero silent failures',
        },
      ];

  const workbenches = zh
    ? [
        {
          id: 'wb-inquiry',
          badge: '工作台 01 · 获客与 CRM',
          title: '询盘分拣与跟进工作台',
          desc: '集中呈现多渠道新询盘、CRM 查重结果与买家语种回复草稿，业务员一眼识别高意向单并一键放行。',
          href: '/zh/workflows/inquiry-crm-handoff/',
          cta: '查看工作流规格 →',
          uiHeader: 'Inquiry Triage Queue · 今日 18 条待复核',
          uiRows: [
            { tag: 'DE · A类', title: 'Nordic Home GmbH · 3,000 pcs', meta: '德语草稿就绪', state: 'ready' },
            { tag: 'US · 老客', title: 'Pacific Retail Co. · 补单询价', meta: '已关联历史报价', state: 'ready' },
            { tag: 'FR · 缺港', title: 'Maison Atelier · 缺目的地港', meta: '需补充运费项', state: 'warn' },
          ],
        },
        {
          id: 'wb-sku',
          badge: '工作台 02 · 上新与测品',
          title: '多语言 SKU 与测品发布台',
          desc: '左侧对照工厂源规格，右侧实时查看 US / DE / JP 三语草稿、单位换算与测品卖点校验状态。',
          href: '/zh/workflows/multilingual-sku-listing/',
          cta: '查看工作流规格 →',
          uiHeader: 'SKU-402 · 多站点发布检查',
          uiRows: [
            { tag: 'US 站', title: '9.6 × 4.7 in · 5 点卖点已校验', meta: '4/4 项通过', state: 'ready' },
            { tag: 'JP 站', title: '24.5 × 12.0 cm · 敬语合规', meta: '4/4 项通过', state: 'ready' },
            { tag: 'DE 站', title: '净重 320g vs 350g 来源冲突', meta: '待运营确认', state: 'warn' },
          ],
        },
        {
          id: 'wb-geo',
          badge: '工作台 03 · SEO & GEO',
          title: '海外搜索与 AI 引用雷达',
          desc: '跟踪核心买家问题在 Google 收录与 ChatGPT / Perplexity 回答中的引用状态，自动标出缺口页面。',
          href: '/zh/workflows/seo-geo-growth-pipeline/',
          cta: '查看工作流规格 →',
          uiHeader: 'GEO Citation Radar · 固定问题集巡检',
          uiRows: [
            { tag: 'Schema', title: 'Service + FAQPage + hreflang', meta: '0 错误 · 已索引', state: 'ready' },
            { tag: 'AI 引用', title: 'ChatGPT / Perplexity 买家问答', meta: '周度快照留痕', state: 'ready' },
            { tag: '待补齐', title: 'DE/EN 对比页内链覆盖', meta: '已加入本周简报', state: 'info' },
          ],
        },
        {
          id: 'wb-ops',
          badge: '工作台 04 · 仓储与日报',
          title: '仓储预警与运营晨报台',
          desc: '聚合海外仓安全库存、在途延迟与店铺异常指标，每天定时推送可执行晨报到飞书、钉钉或邮箱。',
          href: '#contact',
          cta: '预约定制该工作台 →',
          uiHeader: 'Daily Ops Desk · 08:30 自动晨报',
          uiRows: [
            { tag: 'P0 断货', title: '美西仓 SKU-108 可售天数 < 7 天', meta: '已通知供应链', state: 'warn' },
            { tag: '履约 SLA', title: '昨日 48h 揽收达成率 99.1%', meta: '较基线 +1.4%', state: 'ready' },
            { tag: '测品异动', title: '新品组 B 加购率高于均值', meta: '建议扩充素材', state: 'info' },
          ],
        },
      ]
    : [
        {
          id: 'wb-inquiry',
          badge: 'Workbench 01 · Lead Gen & CRM',
          title: 'Inquiry Triage & CRM Console',
          desc: 'Centralizes incoming inquiries, CRM match context, and localized reply drafts so sales reps approve Tier-A leads in minutes.',
          href: '/workflows/inquiry-crm-handoff/',
          cta: 'Inspect blueprint →',
          uiHeader: 'Inquiry Triage Queue · 18 pending review',
          uiRows: [
            { tag: 'DE · Tier-A', title: 'Nordic Home GmbH · 3,000 pcs', meta: 'DE draft ready', state: 'ready' },
            { tag: 'US · Repeat', title: 'Pacific Retail Co. · Reorder quote', meta: 'Linked quote log', state: 'ready' },
            { tag: 'FR · Gap', title: 'Maison Atelier · Missing dest. port', meta: 'Needs freight check', state: 'warn' },
          ],
        },
        {
          id: 'wb-sku',
          badge: 'Workbench 02 · Catalog & Testing',
          title: 'Multilingual SKU & Product-Test Desk',
          desc: 'Side-by-side supplier spec normalization with US / DE / JP localized drafts, unit checks, and product-testing copy readiness.',
          href: '/workflows/multilingual-sku-listing/',
          cta: 'Inspect blueprint →',
          uiHeader: 'SKU-402 · Multi-Market Readiness',
          uiRows: [
            { tag: 'US Store', title: '9.6 × 4.7 in · 5 bullets validated', meta: '4/4 checks passed', state: 'ready' },
            { tag: 'JP Store', title: '24.5 × 12.0 cm · tone compliant', meta: '4/4 checks passed', state: 'ready' },
            { tag: 'DE Store', title: 'Net weight 320g vs 350g conflict', meta: 'Operator review', state: 'warn' },
          ],
        },
        {
          id: 'wb-geo',
          badge: 'Workbench 03 · SEO & GEO',
          title: 'SEO & GEO Citation Radar',
          desc: 'Tracks Google indexing alongside ChatGPT and Perplexity citation coverage across your core buyer questions.',
          href: '/workflows/seo-geo-growth-pipeline/',
          cta: 'Inspect blueprint →',
          uiHeader: 'GEO Citation Radar · Weekly Prompt Audit',
          uiRows: [
            { tag: 'Schema', title: 'Service + FAQPage + hreflang', meta: '0 errors · indexed', state: 'ready' },
            { tag: 'AI Cite', title: 'ChatGPT / Perplexity buyer queries', meta: 'Weekly snapshot', state: 'ready' },
            { tag: 'Next up', title: 'Comparison page internal links', meta: 'Queued in brief', state: 'info' },
          ],
        },
        {
          id: 'wb-ops',
          badge: 'Workbench 04 · Warehousing & Ops',
          title: 'Warehouse Alert & Daily Ops Desk',
          desc: 'Unifies overseas warehouse stockout risks, transit delays, and storefront anomalies into an 08:30 Feishu, Slack, or email brief.',
          href: '#contact',
          cta: 'Scope this workbench →',
          uiHeader: 'Daily Ops Desk · 08:30 Automated Brief',
          uiRows: [
            { tag: 'P0 Stock', title: 'US-West SKU-108 < 7 days cover', meta: 'Supply notified', state: 'warn' },
            { tag: '48h SLA', title: 'Carrier scan rate 99.1% yesterday', meta: '+1.4% vs baseline', state: 'ready' },
            { tag: 'Test Lift', title: 'New batch B add-to-cart above avg', meta: 'Ready to scale', state: 'info' },
          ],
        },
      ];

  const chainStages = zh
    ? [
        {
          num: '01',
          name: '获客与线索',
          short: 'SEO / GEO 与多渠道引流',
          ai: '按买家真实提问持续生成双语专题简报、Schema 结构化标记，并自动汇集官网表单、社媒与邮件线索。',
          human: '确认核心产品卖点、目标市场优先级与品牌口径，终审关键落地页。',
          systems: '官网 / Google Search Console / 表单 / 社媒',
          output: '结构化线索队列 + 双语 SEO/GEO 页面资产',
        },
        {
          num: '02',
          name: '询盘与 CRM',
          short: '分拣查重与报价跟进',
          ai: '抽取公司、数量与交期字段，比对 CRM 历史往来，自动分级并起草买家语种首次回复与跟进提醒。',
          human: '核对阶梯报价、打样条款与大客户谈判策略，确认后点击发送。',
          systems: '企业邮箱 / HubSpot / 飞书 / 自建 CRM',
          output: '干净的 CRM 商机档案 + 审核留痕的回复记录',
        },
        {
          num: '03',
          name: '商品与测品',
          short: '多语种上新与卖点测试',
          ai: '合并工厂规格表与单位换算，产出多站点 Listing 草稿与测品角度，并聚合评论提炼改进项。',
          human: '处理标红的规格冲突、品牌合规词把关，决定测品预算与主推款。',
          systems: 'Shopify / Amazon / ERP / 供应商表格',
          output: '多站点可发布草稿包 + 测品归因周报',
        },
        {
          num: '04',
          name: '仓储与履约',
          short: '库存预警与异常协同',
          ai: '定时同步 ERP 与海外仓数据，提前识别断货风险、在途延迟和异常工单，自动分派给对应负责人。',
          human: '审批补货采购单、处理大额客诉赔偿与承运商异常协商。',
          systems: 'ERP / 海外仓 WMS / 物流接口 / 飞书钉钉',
          output: '每日 08:30 运营晨报 + P0 异常闭环清单',
        },
        {
          num: '05',
          name: '复盘与增长',
          short: '基线对照与规则迭代',
          ai: '汇总各工作流的耗时变化、人工修改热点与 AI 引擎引用趋势，自动生成月度复盘与优化建议。',
          human: '评估试点 ROI，决定下一条需要接入的业务环节或规则升级。',
          systems: '审计日志 / GA4 / GSC / BI 看板',
          output: '月度工时与质量基线报告 + 下一期试点清单',
        },
      ]
    : [
        {
          num: '01',
          name: 'Acquisition & Leads',
          short: 'SEO / GEO & inbound capture',
          ai: 'Turns real buyer questions into bilingual briefs and structured schema while capturing web form, email, and social leads.',
          human: 'Sets target market priorities, positioning voice, and final approval on flagship landing pages.',
          systems: 'Website / Search Console / Forms / Social',
          output: 'Structured lead queue + bilingual SEO/GEO assets',
        },
        {
          num: '02',
          name: 'Inquiry & CRM',
          short: 'Triage, dedup & quoting',
          ai: 'Parses buyer company, MOQ, and lead time, matches CRM history, scores intent, and drafts localized replies.',
          human: 'Confirms tiered pricing, sample terms, and key-account strategy before clicking send.',
          systems: 'Shared Inbox / HubSpot / Feishu / Custom CRM',
          output: 'Clean CRM records + audited reply drafts',
        },
        {
          num: '03',
          name: 'Catalog & Testing',
          short: 'Multilingual SKU & test loops',
          ai: 'Normalizes supplier sheets, converts units, builds multi-market drafts, and clusters buyer review insights.',
          human: 'Resolves flagged spec conflicts, clears compliance claims, and decides which SKUs to scale.',
          systems: 'Shopify / Amazon / ERP / Supplier sheets',
          output: 'Multi-store draft pack + product-test brief',
        },
        {
          num: '04',
          name: 'Warehousing & Ops',
          short: 'Stock alerts & SLA routing',
          ai: 'Syncs ERP and warehouse feeds on schedule to surface stockout risks, transit delays, and SLA breaches early.',
          human: 'Approves purchase reorders, handles escalated claims, and negotiates carrier exceptions.',
          systems: 'ERP / Overseas WMS / Carriers / Slack & Feishu',
          output: '08:30 daily ops brief + P0 exception queue',
        },
        {
          num: '05',
          name: 'Review & Growth',
          short: 'Baseline audits & next pilot',
          ai: 'Aggregates weekly hours saved, top human edit patterns, and AI citation snapshots into monthly reviews.',
          human: 'Evaluates pilot ROI and picks the next high-leverage workflow to automate.',
          systems: 'Audit Logs / GA4 / GSC / BI Sheets',
          output: 'Monthly baseline report + next pilot roadmap',
        },
      ];

  const aboutPillars = zh
    ? [
        { num: '01', title: '需求拆解与流程梳理', desc: '先看真实表单、表格和聊天记录，找出真正耗工时和易出错的步骤，不为上 AI 而上 AI。' },
        { num: '02', title: '业务对齐与验收口径', desc: '动手前先与业务负责人对齐基线数字、人工放行规则与异常降级方式，交付有据可验。' },
        { num: '03', title: 'SEO + GEO 双引擎建设', desc: '把技术结构化、双语 hreflang、Sitemap 与 llms.txt 融入站点，兼顾 Google 与 AI 搜索引用。' },
        { num: '04', title: '工作流开发与完整交接', desc: '围绕现有系统写清代码与规则，部署在你的账号下，附带 Runbook 与团队实操培训。' },
      ]
    : [
        { num: '01', title: 'Requirement & Process Mapping', desc: 'Start from real inboxes, sheets, and edge cases to isolate where hours and errors actually happen.' },
        { num: '02', title: 'Business Alignment & Metrics', desc: 'Agree on baseline numbers, human-approval gates, and fallback paths before writing production code.' },
        { num: '03', title: 'SEO + GEO Technical Base', desc: 'Build clean hreflang, JSON-LD, sitemaps, and llms.txt so both Google and AI assistants cite you.' },
        { num: '04', title: 'End-to-End Delivery & Handover', desc: 'Deploy under your own accounts with modular prompts, audit logs, runbooks, and team walkthroughs.' },
      ];

  const stackBadges = [
    'CRM / ERP APIs',
    'Shopify / Amazon',
    'Feishu / DingTalk / Slack',
    'Email & Webhooks',
    'Astro / Cloudflare Pages',
    'JSON-LD / hreflang / llms.txt',
    'Audit & Rollback Logs',
  ];

  const deliverySteps = zh
    ? [
        {
          n: '01',
          dur: '第 1 周',
          title: '梳理现有流程与真实样例',
          desc: '和一线业务或运营直接过一遍真实邮件、表格与系统截图，记录当前单均耗时、高频返工点以及必须人工拍板的边界。',
          deliverable: '产出：现状流程图 + 两周基线记录表',
        },
        {
          n: '02',
          dur: '第 1–2 周',
          title: '选定单点试点与验收口径',
          desc: '挑出一条投入产出最清晰的工作流，写清输入来源、草稿写入位置、异常队列规则以及上线前如何验收，书面确认后开工。',
          deliverable: '产出：试点规格书 + 验收检查清单',
        },
        {
          n: '03',
          dur: '第 2–4 周',
          title: '搭建集成并压测异常边界',
          desc: '接通现有 CRM、ERP、店铺或飞书接口，重点测试缺字段、重名客户、单位冲突、小语种与接口超时等脏数据场景。',
          deliverable: '产出：可运行试点环境 + 异常队列与日志',
        },
        {
          n: '04',
          dur: '第 4–6 周',
          title: '并行试跑与完整文档交接',
          desc: '与原流程并行试跑并收集团队修改点，调稳后移交源码仓库、账号配置、中文运行手册与实操录屏，附上线后稳定期答疑。',
          deliverable: '产出：源码/账号归属 + Runbook + 团队交接',
        },
      ]
    : [
        {
          n: '01',
          dur: 'Week 1',
          title: 'Map real work & edge cases',
          desc: 'Walk through real emails, sheets, and system screens with your operators to log baseline minutes, rework loops, and mandatory human sign-offs.',
          deliverable: 'Output: Current-state map + 2-week baseline sheet',
        },
        {
          n: '02',
          dur: 'Week 1–2',
          title: 'Scope one measurable pilot',
          desc: 'Select the highest-leverage workflow and lock down inputs, draft-only sync targets, exception routing, and acceptance checks before building.',
          deliverable: 'Output: Written pilot spec + acceptance checklist',
        },
        {
          n: '03',
          dur: 'Week 2–4',
          title: 'Build integrations & test failure modes',
          desc: 'Wire into your CRM, ERP, store, or messaging tools, then stress-test messy cases: missing fields, duplicates, unit conflicts, and API outages.',
          deliverable: 'Output: Working pilot + exception queue & logs',
        },
        {
          n: '04',
          dur: 'Week 4–6',
          title: 'Parallel run & full team handover',
          desc: 'Run alongside today’s workflow, tune from real reviewer edits, then hand over repo, credentials, runbook, and walkthrough recording.',
          deliverable: 'Output: Full repo/account ownership + Runbook',
        },
      ];

  const acceptancePillars = zh
    ? [
        {
          num: '01',
          title: '业务结果对照基线',
          desc: '不看演示效果，只看实测对比：单均处理耗时、首次响应速度、上新一次通过率或 P0 告警覆盖率是否优于启动前基线。',
        },
        {
          num: '02',
          title: '系统可靠性与安全降级',
          desc: '低置信度、字段冲突与模型波动必须自动停在异常队列；即使某个接口临时故障，也能一键切回原人工流程不卡单。',
        },
        {
          num: '03',
          title: '团队能独立接手维护',
          desc: '交接不是丢一个黑盒链接，而是把规则表、提示词、运行手册和权限全部交给你的团队，日常运营无需依赖外部即可调整。',
        },
      ]
    : [
        {
          num: '01',
          title: 'Verified Against Baseline',
          desc: 'Success is measured against pre-pilot numbers—minutes per item, first-reply speed, first-pass listing accuracy, or zero missed P0 alerts.',
        },
        {
          num: '02',
          title: 'Reliability & Safe Fallback',
          desc: 'Low-confidence records and conflicts stop at the exception queue, and any upstream outage degrades cleanly back to manual operations.',
        },
        {
          num: '03',
          title: 'Team Independence at Handover',
          desc: 'No black-box lock-in: prompts, rule tables, runbooks, and credentials belong to your team so operators can run and adjust independently.',
        },
      ];

  const handoverPackage = zh
    ? [
        {
          tag: '交付物 01',
          title: '源码与配置仓库（Repo & Config）',
          items: ['全部代码部署在客户自有 Git / 云账号', '最小权限 API Key 与环境变量模板', '版本标签与环境一键重建说明'],
        },
        {
          tag: '交付物 02',
          title: '运行手册与规则表（Runbook & Prompts）',
          items: ['字段映射表、业务词典与提示词版本说明', '复核人员一页纸操作卡（无需代码基础）', '高频报错与人工排查对照表'],
        },
        {
          tag: '交付物 03',
          title: '回滚与审计日志（Rollback & Audit Log）',
          items: ['每次自动写入均记录来源、差异与复核人', '工作流总开关与单步暂停机制', '接口异常时的自动降级人工流程'],
        },
        {
          tag: '交付物 04',
          title: '团队实操交接（Team Walkthrough）',
          items: ['60 分钟线上实操交接与完整录屏回放', '模拟 3 类典型异常单的现场演练', '上线后两周稳定期边界问题答疑'],
        },
      ]
    : [
        {
          tag: 'Artifact 01',
          title: 'Repo & Configuration',
          items: ['Deployed inside your own Git & cloud accounts', 'Least-privilege API keys & env templates', 'Tagged releases with rebuild instructions'],
        },
        {
          tag: 'Artifact 02',
          title: 'Runbook & Prompt Spec',
          items: ['Field mapping tables, taxonomy & versioned prompts', 'One-page reviewer quick-card (no coding needed)', 'Common error codes & troubleshooting steps'],
        },
        {
          tag: 'Artifact 03',
          title: 'Rollback & Audit Log',
          items: ['Every automated write logs source, diff & approver', 'Master pause switch & per-step toggle', 'Documented manual fallback on upstream outage'],
        },
        {
          tag: 'Artifact 04',
          title: 'Team Walkthrough',
          items: ['60-minute live handover session + recording', 'Hands-on drill across 3 real exception scenarios', 'Two-week post-launch stabilization Q&A window'],
        },
      ];

  const engagements = zh
    ? [
        {
          badge: '方案 A · 轻量起步',
          title: '轻量陪跑与流程诊断',
          subtitle: '适合内部已有执行或技术人员，想快速选出最高 ROI 的试点并搭出第一版规范。',
          timeline: '典型周期：2–4 周（可按需延续）',
          featured: false,
          items: [
            '全面梳理获客、CRM、仓储或测品中的 2–3 条候选流程',
            '输出书面试点优先级、两周基线测量口径与验收清单',
            '共建提示词规范、字段映射表与人工复核边界',
            '每周固定同步评审实际运行样本并持续调优',
          ],
          cta: '预约流程诊断',
        },
        {
          badge: '方案 B · 推荐落地',
          title: '端到端定制工作流交付',
          subtitle: '适合希望直接拿回一条接好现有系统、经过基线验证、团队能直接上手的生产工作流。',
          timeline: '典型周期：3–6 周（按单条工作流定界）',
          featured: true,
          items: [
            '从现状梳理到系统集成、异常队列与审计日志全链路开发',
            '部署在你自己的云账号与仓库下，源码与配置 100% 归属团队',
            '并行试跑对照启动前基线验收，达标后再正式移交',
            '含完整中文 Runbook、团队实操交接录屏与两周稳定期答疑',
          ],
          cta: '预约试点交付',
        },
      ]
    : [
        {
          badge: 'Option A · Fast Start',
          title: 'Advisory & Workflow Sprint',
          subtitle: 'For teams with in-house operators or builders who want fast pilot selection and production-grade guardrails.',
          timeline: 'Typical timeline: 2–4 weeks (extendable)',
          featured: false,
          items: [
            'Audit 2–3 candidate workflows across lead gen, CRM, warehousing, or product testing',
            'Written ROI priority ranking, baseline sheet, and acceptance criteria',
            'Co-design prompt library, field mappings, and human-review rules',
            'Weekly working sessions reviewing live outputs and tightening edge cases',
          ],
          cta: 'Book a process audit',
        },
        {
          badge: 'Option B · Full Delivery',
          title: 'End-to-End Custom Workflow Delivery',
          subtitle: 'For teams who want a production workflow wired into existing tools, verified against baseline, and ready to own.',
          timeline: 'Typical timeline: 3–6 weeks per workflow',
          featured: true,
          items: [
            'Full build from mapping to API integration, exception queue, and audit logging',
            'Deployed under your own cloud & repo accounts with 100% ownership',
            'Parallel run measured against pre-pilot baseline before sign-off',
            'Includes plain-language runbook, team walkthrough recording & 2-week stabilization',
          ],
          cta: 'Scope a pilot delivery',
        },
      ];

  const comparisonRows = zh
    ? [
        ['贴合现有流程', '固定模板，需团队改流程迁就软件', '按文档开发，容易与一线实操脱节', '深入真实业务流，围绕现有系统增量改造'],
        ['人工复核与风控', '多为全自动或缺少细粒度异常队列', '常忽略脏数据、冲突标红与降级路径', '默认草稿写入 + 异常队列 + 完整审计日志'],
        ['数据与源码归属', '按席位订阅，核心规则锁在平台内', '源码归属需额外谈判，维护依赖原外包', '部署在企业自有账号，源码/提示词/文档全交接'],
        ['首条上线周期', '配置快，但跨系统联调仍靠人工补洞', '通常 2–4 个月起步，沟通链路长', '3–6 周跑通单点试点，基线验收后再决定扩展'],
      ]
    : [
        ['Fit to real ops', 'Fixed templates; team adapts to the tool', 'Spec-driven; often drifts from daily reality', 'Built inside your real process & existing stack'],
        ['Human guardrails', 'Basic toggles; weak exception routing', 'Edge cases & fallbacks often bolted on late', 'Draft-only writes, exception queue & audit logs'],
        ['Data & ownership', 'Per-seat lock-in; rules live on vendor SaaS', 'Ongoing vendor dependency for routine edits', 'Your cloud & repos; full code, prompts & docs'],
        ['Time to first value', 'Fast signup, manual glue work remains', '2–4+ months with multi-layer handoffs', '3–6 weeks for one baseline-verified pilot'],
      ];

  return {
    guideTitle,
    guideItems,
    L,
    wfCards,
    benchmarks,
    snapshots,
    calcDefaults,
    serviceTracks,
    handoffNodes,
    workbenches,
    chainStages,
    aboutPillars,
    stackBadges,
    deliverySteps,
    acceptancePillars,
    handoverPackage,
    engagements,
    comparisonRows,
  };
}
