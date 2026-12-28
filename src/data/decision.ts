import type { L, PageDef } from './types';

const l = (en: string, zh: string): L => ({ en, zh });
const HOME = { name: l('Home', '首页'), path: '/' };
const RES = { name: l('Procurement', '采购资源'), path: '/resources/' };
const CMP = { name: l('Compare', '对比'), path: '/compare/' };
const rel = (ps: string[]) => ps.map((p) => ({ title: l('', ''), desc: l('', ''), href: p }));

// ---------------- CAPABILITIES ----------------
export const capabilitiesPage: PageDef = {
  path: '/capabilities/',
  kind: 'capability',
  metaTitle: l('Delivery Capabilities: FDE AI Workflow Delivery & Handover | JumpFDE', '交付能力：FDE AI 工作流交付与交接｜JumpFDE'),
  metaDesc: l('JumpFDE delivery capabilities: process mapping, tool integration, AI drafting and classification, human review design, exception queues, acceptance testing and full handover, with clear boundaries.', 'JumpFDE 交付能力：流程梳理、工具集成、AI 起草与分类、人工复核设计、异常队列、验收测试和完整交接，并说明清晰的边界。'),
  eyebrow: l('Delivery capabilities', '交付能力'),
  title: l('What JumpFDE can deliver, and where the boundaries are', 'JumpFDE 能交付什么，边界在哪里'),
  lead: l('Delivery capability means more than a demo. It covers mapping the process, connecting tools, designing review, testing on real samples and handing over a workflow your team can run.', '交付能力不只是做一个演示。它包括梳理流程、连接工具、设计复核、用真实样例测试，以及交接一个你的团队能自己运行的工作流。'),
  chips: [l('Forward-deployed delivery', '前置部署式交付'), l('Human review by design', '复核机制内建'), l('Source & docs handover', '源码与文档交接')],
  crumbs: [HOME, { name: l('Delivery capabilities', '交付能力'), path: '/capabilities/' }],
  blocks: [
    { type: 'prose', eyebrow: l('Definition', '定义'), title: l('What delivery capability means', '交付能力指什么'), paragraphs: [l('JumpFDE delivery capability is the ability to take one business workflow from its current manual state to a reviewed, documented and handed-over AI workflow. It combines process understanding, integration with existing tools, AI drafting and classification, review design, acceptance testing and documentation.', 'JumpFDE 的交付能力，是指把一条业务流程从当前的人工状态，带到经过复核、有文档记录并完成交接的 AI 工作流。它结合了流程理解、与现有工具的集成、AI 起草与分类、复核设计、验收测试和文档编写。')] },
    { type: 'cards', eyebrow: l('Capabilities', '能力'), title: l('Six delivery capabilities', '六项交付能力'), cols: 3, items: [
      { kicker: '01', title: l('Process mapping', '流程梳理'), body: l('Document steps, tools, owners, volumes and exceptions with the people who do the work.', '和实际做事的人一起记录步骤、工具、负责人、单量和异常情况。') },
      { kicker: '02', title: l('Tool integration', '工具集成'), body: l('Connect email, spreadsheets, CRM, store backends, forms and messaging tools through imports, automation platforms or APIs.', '通过导入、自动化平台或 API 连接邮箱、表格、CRM、店铺后台、表单和即时通讯工具。') },
      { kicker: '03', title: l('AI drafting and classification', 'AI 起草与分类'), body: l('Design prompts, rules and checks for classification, extraction, summaries and drafts.', '为分类、提取、摘要和草稿设计提示词、规则和检查。') },
      { kicker: '04', title: l('Review and exception design', '复核与异常设计'), body: l('Choose review modes, build exception queues and make review fast for the people who approve.', '选择复核模式，搭建异常队列，让负责确认的人能快速复核。') },
      { kicker: '05', title: l('Acceptance testing', '验收测试'), body: l('Test on agreed sample sets, record results and document known limitations.', '在约定的样例集上测试，记录结果并写明已知限制。') },
      { kicker: '06', title: l('Handover and enablement', '交接与赋能'), body: l('Hand over source, configuration, runbooks and review guidelines, and walk the team through operations.', '交接源码、配置、运行手册和复核规范，并带团队熟悉日常运行。') },
    ] },
    { type: 'steps', eyebrow: l('Method', '方法'), title: l('Four delivery stages', '四个交付阶段'), items: [
      { title: l('Diagnose', '诊断'), body: l('Pick the first workflow and define baseline and acceptance criteria.', '选定第一条工作流，确定基线和验收标准。') },
      { title: l('Build', '搭建'), body: l('Connect tools and build the workflow with review and exceptions.', '连接工具，搭建带复核和异常处理的工作流。') },
      { title: l('Validate', '验证'), body: l('Run side by side with the current process and tune.', '与现有流程并行运行并调优。') },
      { title: l('Hand over', '交接'), body: l('Transfer ownership with documentation and a walkthrough.', '通过文档和讲解完成所有权移交。') },
    ] },
    { type: 'table', eyebrow: l('Boundaries', '边界'), title: l('Scope and boundaries', '范围与边界'), head: [l('Area', '方面'), l('In scope', '范围内'), l('Out of scope or needs discussion', '范围外或需另行讨论')], rows: [
      [l('Automation', '自动化'), l('Repetitive preparation, classification, drafting, routing and reporting', '重复的准备、分类、起草、分流和报表'), l('Fully autonomous decisions on prices, contracts or refunds', '对价格、合同或退款的完全自主决策')],
      [l('Platforms', '平台'), l('Tools with export, integration or API access', '支持导出、集成或 API 访问的工具'), l('Actions that break platform rules, such as fake engagement', '违反平台规则的操作，例如虚假互动')],
      [l('Content', '内容'), l('Business content drafts reviewed by your team', '由你的团队审核的业务内容草稿'), l('Fully autonomous publishing without review', '未经审核的全自动发布')],
      [l('Ownership', '所有权'), l('Handover of source, configuration and documentation', '交接源码、配置和文档'), l('Lock-in to a closed system you cannot run yourself', '绑定到你无法自行运行的封闭系统')],
    ], highlight: 1 },
    { type: 'checklist', eyebrow: l('Handover package', '交接包'), title: l('What the handover package contains', '交接包包含什么'), items: [
      l('Source code and configuration', '源码与配置'),
      l('Runbook for daily operation, exceptions and rollback', '日常运行、异常处理和回滚的运行手册'),
      l('Review guidelines and acceptance record', '复核规范与验收记录'),
      l('List of connected tools, accounts and permissions', '已连接工具、账号和权限清单'),
    ] },
  ],
  faqs: [
    { q: l('Do you work onsite?', '会到现场吗？'), a: l('Most mapping and review sessions happen remotely through calls and shared documents. Onsite work can be discussed for specific projects.', '大多数梳理和复核通过远程会议和共享文档进行。具体项目可以讨论现场工作。') },
    { q: l('Which AI models do you use?', '使用哪些 AI 模型？'), a: l('The model is chosen per workflow based on quality, cost, data requirements and your preferences, and the choice is documented at handover.', '根据质量、成本、数据要求和你的偏好，为每条工作流选择模型，并在交接时记录选择。') },
    { q: l('What happens after handover?', '交接之后怎么办？'), a: l('Your team can run and adjust the workflow. Optional follow-up tuning can be arranged if processes change.', '你的团队可以自己运行和调整工作流。如果流程变化，可以安排可选的后续调优。') },
  ],
  related: rel(['/services/', '/cases/', '/resources/acceptance-handoff/', '/compare/']),
};

// ---------------- RESOURCES ----------------
interface Res { slug: string; name: L; card: L; metaDesc: L; lead: L; blocks: PageDef['blocks']; faqs: PageDef['faqs'] }

const resources: Res[] = [
  {
    slug: 'rfp-checklist', name: l('AI workflow RFP checklist', 'AI 工作流需求清单'),
    card: l('What to prepare before asking for an AI workflow proposal.', '在询价 AI 工作流方案前需要准备什么。'),
    metaDesc: l('A procurement checklist for AI workflow projects: process description, tools, volume, data samples, review requirements, acceptance criteria and handover expectations.', 'AI 工作流项目的采购清单：流程描述、工具、单量、数据样例、复核要求、验收标准和交接期望。'),
    lead: l('A clear brief helps you compare proposals and helps the delivery side scope a realistic pilot. Use this checklist before requesting a proposal.', '清晰的需求说明有助于比较方案，也有助于交付方规划一个现实可行的试点。询价前可以用这份清单做准备。'),
    blocks: [
      { type: 'checklist', eyebrow: l('Checklist', '清单'), title: l('Information to include in your brief', '需求说明中应包含的信息'), items: [
        l('The workflow you want to improve, described step by step', '你想改进的工作流，按步骤描述'),
        l('Tools and systems involved, and whether they allow export or API access', '涉及的工具和系统，以及它们是否支持导出或 API 访问'),
        l('Weekly or monthly volume and current minutes per item', '每周或每月单量，以及当前每条耗时'),
        l('A small set of anonymized sample items', '一小组脱敏的样例条目'),
        l('Which outputs must be approved by a person', '哪些输出必须由人工确认'),
        l('Data sensitivity and permission requirements', '数据敏感度和权限要求'),
        l('Expected acceptance criteria', '期望的验收标准'),
        l('Handover expectations: source, documentation and training', '交接期望：源码、文档和培训'),
        l('Timeline and budget range', '时间计划和预算范围'),
      ] },
      { type: 'cards', eyebrow: l('Evaluation', '评估'), title: l('Questions to ask providers', '可以向服务方提出的问题'), cols: 3, items: [
        { title: l('How will you measure success?', '如何衡量成功？'), body: l('Look for sample sets, thresholds and a baseline, not only a demo.', '看对方是否提出样例集、门槛和基线，而不只是演示。') },
        { title: l('Who owns the result?', '成果归谁？'), body: l('Confirm source, configuration and documentation are handed over.', '确认源码、配置和文档会交接。') },
        { title: l('How is review handled?', '如何处理复核？'), body: l('Ask which outputs need approval and how exceptions are routed.', '询问哪些输出需要确认，异常如何分流。') },
      ] },
    ],
    faqs: [{ q: l('Do we need sample data before the first call?', '第一次沟通前需要准备样例数据吗？'), a: l('It helps but is not required. A description of the process and volume is enough to start; anonymized samples are useful for scoping the pilot.', '有帮助，但不是必须。描述流程和单量就足以开始；脱敏样例对规划试点很有用。') }],
  },
  {
    slug: 'security-boundaries', name: l('Data security and access boundaries', '数据安全与访问边界'),
    card: l('How data, accounts and permissions are handled during delivery.', '交付过程中如何处理数据、账号和权限。'),
    metaDesc: l('Data security and access boundaries for AI workflow delivery: least-privilege access, separate workspaces, anonymized samples, logging and handover of credentials.', 'AI 工作流交付中的数据安全与访问边界：最小权限访问、独立工作区、脱敏样例、日志和凭证交接。'),
    lead: l('AI workflows touch customer messages, orders and internal documents. Clear boundaries keep delivery safe and make handover clean.', 'AI 工作流会接触客户消息、订单和内部文档。清晰的边界让交付更安全，也让交接更干净。'),
    blocks: [
      { type: 'cards', eyebrow: l('Principles', '原则'), title: l('Security principles', '安全原则'), cols: 3, items: [
        { title: l('Least privilege', '最小权限'), body: l('Access only the accounts and data needed for the workflow, with permissions limited to the task.', '只访问工作流所需的账号和数据，权限限定在任务范围内。') },
        { title: l('Your accounts', '使用你的账号'), body: l('Where possible, workflows run in your own accounts and workspaces so ownership stays with you.', '尽可能让工作流运行在你自己的账号和工作区中，所有权留在你手里。') },
        { title: l('Separate client data', '客户数据隔离'), body: l('For agencies, each client’s data stays in a separate workspace.', '对代运营来说，每个客户的数据保存在独立工作区。') },
        { title: l('Anonymized samples', '脱敏样例'), body: l('Early testing can use anonymized samples when real data is sensitive.', '真实数据敏感时，早期测试可以使用脱敏样例。') },
        { title: l('Logging', '日志'), body: l('Workflows record inputs, outputs, review decisions and exceptions for audit.', '工作流记录输入、输出、复核决定和异常，便于审计。') },
        { title: l('Credential handover', '凭证交接'), body: l('At handover, access is transferred or revoked as agreed, and credentials are documented.', '交接时按约定转移或撤销访问权限，并记录凭证情况。') },
      ] },
      { type: 'checklist', eyebrow: l('Questions', '问题'), title: l('Security questions to settle before a pilot', '试点前需要确认的安全问题'), items: [
        l('Which data may be sent to an AI model, and which must stay internal', '哪些数据可以发送给 AI 模型，哪些必须留在内部'),
        l('Who can approve outputs and change prompts or rules', '谁可以确认输出、修改提示词或规则'),
        l('How long logs are kept and who can read them', '日志保留多久，谁可以查看'),
        l('What happens to access when the project ends', '项目结束时访问权限如何处理'),
      ] },
    ],
    faqs: [{ q: l('Will our data be used to train models?', '我们的数据会被用来训练模型吗？'), a: l('Data handling depends on the model provider and plan chosen. The choice and its data terms are documented during scoping so you can decide.', '数据处理方式取决于所选的模型提供方和方案。选型及其数据条款会在规划阶段记录下来，由你决定。') }],
  },
  {
    slug: 'acceptance-handoff', name: l('Acceptance and handover checklist', '验收与交接清单'),
    card: l('How to check a delivered workflow and what the handover should include.', '如何检查交付的工作流，以及交接应包含什么。'),
    metaDesc: l('Acceptance and handover checklist for AI workflows: sample set results, review rules, exception handling, logs, runbook, source code and team walkthrough.', 'AI 工作流的验收与交接清单：样例集结果、复核规则、异常处理、日志、运行手册、源码和团队讲解。'),
    lead: l('Acceptance confirms the workflow meets agreed criteria. Handover confirms your team can run it. Both should be checked before a project is closed.', '验收确认工作流达到约定标准，交接确认你的团队能运行它。项目结束前，两者都应检查。'),
    blocks: [
      { type: 'checklist', eyebrow: l('Acceptance', '验收'), title: l('Acceptance checklist', '验收清单'), items: [
        l('Sample set and expected results agreed in advance', '事先约定样例集和预期结果'),
        l('Results recorded against thresholds for each output type', '按每类输出的门槛记录结果'),
        l('Review steps work as designed for approvers', '复核步骤对确认人员按设计运行'),
        l('Exception queue captures uncertain or failed items', '异常队列能收集不确定或失败的条目'),
        l('Known limitations documented', '已知限制已记录'),
      ] },
      { type: 'checklist', eyebrow: l('Handover', '交接'), title: l('Handover checklist', '交接清单'), items: [
        l('Source code and configuration in your repository or workspace', '源码和配置放在你的仓库或工作区'),
        l('Runbook for operation, exceptions and rollback', '运行、异常和回滚的运行手册'),
        l('Review guidelines', '复核规范'),
        l('List of tools, accounts, permissions and model choices', '工具、账号、权限和模型选择清单'),
        l('Walkthrough with the people who will operate the workflow', '与将来运行工作流的人员一起讲解'),
      ] },
    ],
    faqs: [{ q: l('Can acceptance criteria change during the pilot?', '试点期间验收标准可以调整吗？'), a: l('Yes, if both sides agree and the change is recorded. Real samples often reveal cases that were not considered at the start.', '可以，只要双方同意并记录变更。真实样例常常会暴露开始时没考虑到的情况。') }],
  },
  {
    slug: 'pricing-faq', name: l('Pricing and engagement FAQ', '价格与合作方式问答'),
    card: l('How engagements are scoped and what affects cost.', '合作如何规划范围，以及哪些因素影响成本。'),
    metaDesc: l('Pricing and engagement FAQ for JumpFDE: advisory and workflow sprints, end-to-end delivery, what affects cost, ongoing model usage and handover.', 'JumpFDE 价格与合作方式问答：陪跑与流程诊断、端到端交付、影响成本的因素、持续的模型用量和交接。'),
    lead: l('Pricing depends on scope. This page explains the engagement models and the factors that affect cost, so you can prepare a realistic budget.', '价格取决于范围。本页说明合作方式和影响成本的因素，帮助你准备一个现实的预算。'),
    blocks: [
      { type: 'cards', eyebrow: l('Engagement models', '合作方式'), title: l('Two ways to work together', '两种合作方式'), cols: 2, items: [
        { kicker: l('2–4 weeks', '2–4 周'), title: l('Advisory & workflow sprint', '轻量陪跑与流程诊断'), body: l('Process mapping, pilot scoping, prompt and review rulebook, and weekly tuning for one workflow.', '针对一条工作流的流程梳理、试点规划、提示词与复核规范，以及每周调优。') },
        { kicker: l('3–6 weeks', '3–6 周'), title: l('End-to-end custom workflow delivery', '端到端定制工作流交付'), body: l('Production automation across lead gen, CRM, warehousing and product-testing tools, with exception queues, audit logs and full handover.', '跨获客、CRM、仓储和测品工具的生产级自动化，包含异常队列、审计日志和完整交接。') },
      ] },
      { type: 'table', eyebrow: l('Cost factors', '成本因素'), title: l('What affects cost', '哪些因素影响成本'), head: [l('Factor', '因素'), l('Lower cost when', '成本较低的情况'), l('Higher cost when', '成本较高的情况')], rows: [
        [l('Number of workflows', '工作流数量'), l('One focused workflow', '一条聚焦的工作流'), l('Several connected workflows', '多条相互连接的工作流')],
        [l('Integrations', '集成'), l('Tools with easy export or API access', '容易导出或有 API 的工具'), l('Tools without integration options', '没有集成方式的工具')],
        [l('Review requirements', '复核要求'), l('Simple approval steps', '简单的确认步骤'), l('Multiple roles and permission levels', '多个角色和权限层级')],
        [l('Data quality', '数据质量'), l('Clean, consistent source data', '干净、一致的源数据'), l('Scattered or inconsistent data', '分散或不一致的数据')],
      ] },
    ],
    faqs: [
      { q: l('Are there ongoing costs?', '有持续费用吗？'), a: l('Model and tool usage may have ongoing costs, usually billed by the providers to your own accounts. These are estimated during scoping.', '模型和工具用量可能产生持续费用，通常由提供方直接向你自己的账号计费。这些费用会在规划阶段估算。') },
      { q: l('How do we get a quote?', '如何获得报价？'), a: l('Send an email describing the workflow, tools and weekly volume. You will receive questions to clarify scope and a proposed pilot.', '发邮件说明工作流、工具和每周单量。你会收到用于明确范围的问题和试点建议。') },
      { q: l('Is there a fixed price list?', '有固定价目表吗？'), a: l('No. Each engagement is scoped to the workflow, integrations and review needs, so quotes are prepared after understanding the process.', '没有。每次合作都根据工作流、集成和复核需求规划范围，所以报价会在了解流程后给出。') },
    ],
  },
];

export const resourcePages: PageDef[] = resources.map((r) => {
  const path = '/resources/' + r.slug + '/';
  return {
    path, kind: 'resource',
    metaTitle: { en: r.name.en + ' | JumpFDE Procurement', zh: r.name.zh + '｜JumpFDE 采购资源' },
    metaDesc: r.metaDesc,
    eyebrow: l('Procurement resources', '采购资源'),
    title: r.name, lead: r.lead,
    chips: [l('For buyers and decision makers', '面向采购与决策者')],
    crumbs: [HOME, RES, { name: r.name, path }],
    blocks: r.blocks, faqs: r.faqs,
    related: rel(['/resources/', ...resources.filter((x) => x.slug !== r.slug).slice(0, 2).map((x) => '/resources/' + x.slug + '/'), '/compare/']),
  } satisfies PageDef;
});

export const resourcesHub: PageDef = {
  path: '/resources/', kind: 'hub',
  metaTitle: l('Procurement Resources for AI Workflow Projects | JumpFDE', '采购资源：AI 工作流项目的清单与问答｜JumpFDE'),
  metaDesc: l('Procurement resources for teams evaluating AI workflow delivery: RFP checklist, data security and access boundaries, acceptance and handover checklist, and pricing FAQ.', '为评估 AI 工作流交付的团队准备的采购资源：需求清单、数据安全与访问边界、验收与交接清单，以及价格问答。'),
  eyebrow: l('Procurement resources', '采购资源'),
  title: l('Resources for evaluating and buying AI workflow delivery', '评估和采购 AI 工作流交付的资源'),
  lead: l('Checklists and answers for buyers: how to write a brief, what security boundaries to agree, how to accept and receive a handover, and what affects pricing.', '为采购方准备的清单和解答：如何写需求说明、需要约定哪些安全边界、如何验收和接收交接，以及哪些因素影响价格。'),
  chips: [l('4 resources', '4 份资源'), l('EN / 中文', '中英双语')],
  crumbs: [HOME, RES],
  blocks: [
    { type: 'cards', eyebrow: l('Resources', '资源'), title: l('All procurement resources', '全部采购资源'), cols: 2, items: resources.map((r) => ({ title: r.name, body: r.card, href: '/resources/' + r.slug + '/', footer: l('Open resource ↗', '查看资源 ↗') })) },
    { type: 'steps', eyebrow: l('Buying path', '采购路径'), title: l('From brief to handover', '从需求说明到交接'), items: [
      { title: l('Write the brief', '写需求说明'), body: l('Use the RFP checklist to describe the workflow and expectations.', '用需求清单描述工作流和期望。') },
      { title: l('Agree boundaries', '约定边界'), body: l('Settle data, access and permission questions.', '确认数据、访问和权限问题。') },
      { title: l('Run a pilot', '运行试点'), body: l('Test on real samples with agreed acceptance criteria.', '按约定的验收标准用真实样例测试。') },
      { title: l('Accept and receive', '验收并接收'), body: l('Check acceptance and handover checklists before closing.', '结束前检查验收和交接清单。') },
    ] },
  ],
  related: rel(['/compare/', '/capabilities/', '/cases/', '/insights/']),
};

// ---------------- COMPARE ----------------
interface Cmp { slug: string; name: L; other: L; card: L; metaDesc: L; lead: L; definition: L; rows: L[][]; fit: L[]; otherFit: L[] }

const compares: Cmp[] = [
  {
    slug: 'vs-general-saas', name: l('JumpFDE vs general SaaS tools', 'JumpFDE 与通用 SaaS 工具'), other: l('General SaaS', '通用 SaaS'),
    card: l('When a ready-made tool is enough, and when a workflow built around your process fits better.', '什么时候现成工具就够用，什么时候围绕你的流程搭建的工作流更合适。'),
    metaDesc: l('Compare JumpFDE custom AI workflow delivery with general SaaS tools: fit to process, integrations, review design, ownership and ongoing cost.', '对比 JumpFDE 定制 AI 工作流交付与通用 SaaS 工具：流程适配、集成、复核设计、所有权和持续成本。'),
    lead: l('General SaaS tools are fast to start and work well for standard tasks. Custom workflow delivery fits when your process crosses several tools or needs specific review rules.', '通用 SaaS 工具上手快，适合标准化任务。当你的流程跨越多个工具或需要特定复核规则时，定制工作流交付更合适。'),
    definition: l('The difference between JumpFDE and general SaaS is the starting point: SaaS starts from product features, while JumpFDE starts from your process and connects the tools you already use, with review rules and handover designed for your team.', 'JumpFDE 与通用 SaaS 的区别在于出发点：SaaS 从产品功能出发，JumpFDE 从你的流程出发，连接你已经在用的工具，并为你的团队设计复核规则和交接。'),
    rows: [
      [l('Starting point', '出发点'), l('Product features', '产品功能'), l('Your current process', '你当前的流程')],
      [l('Fit', '适配'), l('You adapt to the tool', '你去适应工具'), l('The workflow adapts to your tools', '工作流适配你的工具')],
      [l('Cross-tool steps', '跨工具环节'), l('Often needs extra connectors or manual copying', '常常需要额外连接器或手工复制'), l('Connected as part of delivery', '作为交付的一部分连接起来')],
      [l('Review rules', '复核规则'), l('Limited to product settings', '受限于产品设置'), l('Designed per output type', '按输出类型设计')],
      [l('Ownership', '所有权'), l('Subscription access', '订阅使用权'), l('Source, configuration and docs handed over', '交接源码、配置和文档')],
    ],
    fit: [l('Your process spans several tools', '你的流程跨越多个工具'), l('You need specific review or exception rules', '你需要特定的复核或异常规则'), l('You want to own and adjust the workflow', '你希望拥有并自行调整工作流')],
    otherFit: [l('The task is standard and well covered by a product', '任务标准化，已有产品能很好覆盖'), l('You need to start immediately with minimal setup', '你需要以最少设置立即开始'), l('Your team prefers a managed interface', '你的团队更喜欢托管式界面')],
  },
  {
    slug: 'vs-traditional-outsourcing', name: l('JumpFDE vs traditional outsourcing', 'JumpFDE 与传统外包'), other: l('Traditional outsourcing', '传统外包'),
    card: l('How forward-deployed delivery differs from specification-driven outsourcing.', '前置部署式交付与按需求文档驱动的外包有何不同。'),
    metaDesc: l('Compare JumpFDE forward-deployed AI delivery with traditional outsourcing: discovery, iteration on real cases, review design, acceptance and handover.', '对比 JumpFDE 前置部署式 AI 交付与传统外包：需求发现、基于真实情况迭代、复核设计、验收和交接。'),
    lead: l('Traditional outsourcing works well when requirements are stable and fully specified. AI workflows often need adjustment as real cases appear, which suits forward-deployed delivery.', '当需求稳定且完整明确时，传统外包效果很好。AI 工作流常常需要随着真实情况出现而调整，这更适合前置部署式交付。'),
    definition: l('JumpFDE differs from traditional outsourcing in how work is discovered and validated: instead of building only from an upfront specification, the workflow is built alongside the team, tested on real items, and handed over with documentation.', 'JumpFDE 与传统外包的区别在于如何发现和验证需求：不是只按前期需求文档开发，而是和团队一起搭建工作流，用真实条目测试，并连同文档一起交接。'),
    rows: [
      [l('Requirements', '需求'), l('Specified upfront', '前期确定'), l('Mapped with the team and refined with real cases', '与团队一起梳理，并用真实情况细化')],
      [l('Contact with users', '与使用者的接触'), l('Often through project managers', '常常通过项目经理'), l('Directly with the people doing the work', '直接对接实际做事的人')],
      [l('Validation', '验证'), l('Acceptance at the end', '最后验收'), l('Side-by-side runs during the pilot', '试点期间并行运行')],
      [l('AI-specific review', 'AI 特有的复核'), l('May be added later', '可能事后补充'), l('Designed from the start', '从一开始就设计')],
      [l('Handover', '交接'), l('Varies by contract', '因合同而异'), l('Source, runbook and review guidelines included', '包含源码、运行手册和复核规范')],
    ],
    fit: [l('The workflow is not fully understood yet', '工作流还没有被完全理解'), l('Real cases are needed to tune AI outputs', '需要真实情况来调优 AI 输出'), l('You want direct collaboration with the builder', '你希望与搭建者直接协作')],
    otherFit: [l('Requirements are fixed and detailed', '需求固定且详细'), l('The project is large and needs many developers', '项目规模大，需要很多开发人员'), l('Procurement requires a fixed specification', '采购要求固定的需求说明')],
  },
  {
    slug: 'vs-inhouse-team', name: l('JumpFDE vs building an in-house team', 'JumpFDE 与自建团队'), other: l('In-house team', '自建团队'),
    card: l('When to build internally, when to bring in forward-deployed delivery, and how to combine both.', '什么时候内部自建，什么时候引入前置部署式交付，以及如何结合两者。'),
    metaDesc: l('Compare JumpFDE delivery with building AI workflows in-house: speed to first pilot, expertise, ownership, maintenance and knowledge transfer.', '对比 JumpFDE 交付与内部自建 AI 工作流：首个试点速度、专业能力、所有权、维护和知识转移。'),
    lead: l('An in-house team builds lasting internal capability. Forward-deployed delivery can get a first workflow running sooner and transfer knowledge through handover.', '自建团队能建立长期的内部能力。前置部署式交付可以更快让第一条工作流运行起来，并通过交接转移知识。'),
    definition: l('JumpFDE and an in-house team are not mutually exclusive: JumpFDE can deliver and hand over the first workflows, and an internal team can then operate and extend them.', 'JumpFDE 和自建团队并不互斥：JumpFDE 可以交付并交接最初的工作流，之后由内部团队运行和扩展。'),
    rows: [
      [l('Time to first pilot', '首个试点所需时间'), l('Depends on hiring and learning', '取决于招聘和学习'), l('Starts with process mapping right away', '立即从流程梳理开始')],
      [l('Expertise', '专业能力'), l('Built over time', '逐步积累'), l('Applied from the first workflow', '从第一条工作流就投入使用')],
      [l('Ownership', '所有权'), l('Fully internal', '完全在内部'), l('Handed over to your team', '交接给你的团队')],
      [l('Maintenance', '维护'), l('Handled internally', '内部负责'), l('Handled internally after handover, with optional support', '交接后由内部负责，可选支持')],
      [l('Best for', '最适合'), l('Long-term, continuous AI programs', '长期、持续的 AI 规划'), l('Getting the first workflows delivered and documented', '交付最初的工作流并形成文档')],
    ],
    fit: [l('You want a first workflow delivered quickly', '你希望快速交付第一条工作流'), l('You do not yet have AI workflow experience internally', '内部还没有 AI 工作流经验'), l('You want documentation your team can build on', '你希望有团队可以继续发展的文档')],
    otherFit: [l('You already have engineers experienced with AI workflows', '你已经有熟悉 AI 工作流的工程师'), l('AI is a core, continuous part of your product', 'AI 是你产品中核心且持续的部分'), l('You can invest in hiring and training', '你可以投入招聘和培训')],
  },
];

export const comparePages: PageDef[] = compares.map((m) => {
  const path = '/compare/' + m.slug + '/';
  return {
    path, kind: 'compare',
    metaTitle: { en: m.name.en + ' | JumpFDE Compare', zh: m.name.zh + '｜JumpFDE 对比' },
    metaDesc: m.metaDesc,
    eyebrow: l('Compare', '对比'),
    title: m.name, lead: m.lead,
    chips: [l('Side-by-side comparison', '并排对比'), l('EN / 中文', '中英双语')],
    crumbs: [HOME, CMP, { name: m.name, path }],
    blocks: [
      { type: 'prose', eyebrow: l('Summary', '概要'), title: l('The short answer', '简短回答'), paragraphs: [m.definition] },
      { type: 'table', eyebrow: l('Comparison', '对比'), title: m.name, head: [l('Dimension', '维度'), m.other, l('JumpFDE', 'JumpFDE')], rows: m.rows, highlight: 2 },
      { type: 'cards', eyebrow: l('Fit', '适合情况'), title: l('Which option fits', '哪种选择更合适'), cols: 2, items: [
        { kicker: l('Choose JumpFDE when', '适合选择 JumpFDE'), title: l('JumpFDE fits when', 'JumpFDE 适合'), body: { en: m.fit.map((x) => x.en).join('; ') + '.', zh: m.fit.map((x) => x.zh).join('；') + '。' } },
        { kicker: { en: 'Consider ' + m.other.en + ' when', zh: '适合考虑' + m.other.zh }, title: m.other, body: { en: m.otherFit.map((x) => x.en).join('; ') + '.', zh: m.otherFit.map((x) => x.zh).join('；') + '。' } },
      ] },
    ],
    faqs: [
      { q: l('Can these options be combined?', '这些选择可以结合吗？'), a: l('Often yes. A custom workflow can connect existing SaaS tools, and a handed-over workflow can be maintained by an in-house team.', '通常可以。定制工作流可以连接现有 SaaS 工具，交接后的工作流也可以由内部团队维护。') },
    ],
    related: rel(['/compare/', ...compares.filter((x) => x.slug !== m.slug).map((x) => '/compare/' + x.slug + '/'), '/resources/']),
  } satisfies PageDef;
});

export const compareHub: PageDef = {
  path: '/compare/', kind: 'hub',
  metaTitle: l('Compare AI Delivery Options: SaaS, Outsourcing & In-House | JumpFDE', '对比 AI 交付方式：SaaS、外包与自建团队｜JumpFDE'),
  metaDesc: l('Compare JumpFDE forward-deployed AI workflow delivery with general SaaS tools, traditional outsourcing and building an in-house team.', '对比 JumpFDE 前置部署式 AI 工作流交付与通用 SaaS 工具、传统外包和自建团队。'),
  eyebrow: l('Compare', '对比'),
  title: l('Compare ways to bring AI into your workflows', '对比把 AI 引入工作流的几种方式'),
  lead: l('Buying a tool, outsourcing development, building in-house and forward-deployed delivery each fit different situations. These comparisons lay out the differences.', '购买工具、外包开发、内部自建和前置部署式交付各有适合的情况。这些对比列出了它们的差异。'),
  chips: [l('3 comparisons', '3 组对比')],
  crumbs: [HOME, CMP],
  blocks: [
    { type: 'table', eyebrow: l('Overview', '总览'), title: l('Four options at a glance', '四种方式一览'), head: [l('Dimension', '维度'), l('General SaaS', '通用 SaaS'), l('Traditional outsourcing', '传统外包'), l('In-house team', '自建团队'), l('JumpFDE', 'JumpFDE')], rows: [
      [l('Starting point', '出发点'), l('Product features', '产品功能'), l('Upfront specification', '前期需求说明'), l('Internal roadmap', '内部规划'), l('Your current process', '你当前的流程')],
      [l('Time to first result', '首次见效时间'), l('Fast for standard tasks', '标准任务很快'), l('Depends on specification and delivery', '取决于需求说明和交付'), l('Depends on hiring', '取决于招聘'), l('Pilot in about 2–4 weeks', '约 2–4 周完成试点')],
      [l('Review design', '复核设计'), l('Product settings', '产品设置'), l('Depends on specification', '取决于需求说明'), l('Depends on team experience', '取决于团队经验'), l('Designed per output type', '按输出类型设计')],
      [l('Ownership', '所有权'), l('Subscription', '订阅'), l('Varies by contract', '因合同而异'), l('Internal', '内部'), l('Handed over with docs', '连同文档交接')],
    ], highlight: 4 },
    { type: 'cards', eyebrow: l('Detailed comparisons', '详细对比'), title: l('Read a detailed comparison', '查看详细对比'), cols: 3, items: compares.map((m) => ({ title: m.name, body: m.card, href: '/compare/' + m.slug + '/', footer: l('Read comparison ↗', '阅读对比 ↗') })) },
  ],
  faqs: [
    { q: l('Is forward-deployed delivery always the best choice?', '前置部署式交付总是最佳选择吗？'), a: l('No. If a standard tool covers the task well, or requirements are fixed and large, another option may fit better. The comparisons explain when.', '不是。如果标准工具能很好覆盖任务，或者需求固定且规模大，其他方式可能更合适。对比页说明了具体情形。') },
  ],
  related: rel(['/capabilities/', '/resources/', '/cases/', '/services/']),
};
