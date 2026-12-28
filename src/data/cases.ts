import type { L, PageDef, Card } from './types';

const l = (en: string, zh: string): L => ({ en, zh });
const HOME = { name: l('Home', '首页'), path: '/' };
const CASES = { name: l('Cases & scenarios', '案例与场景'), path: '/cases/' };
const BENCH = l('Example Benchmark', '示例基准');

export interface CaseInput {
  slug: string;
  name: L;
  audience: L;
  summary: L;
  before: L[];
  workflow: { title: L; body: L }[];
  after: L[];
  metrics: { value: L; label: L }[];
  acceptance: L[];
  related: string[];
}

export const caseInputs: CaseInput[] = [
  {
    slug: 'export-inquiry-crm-handoff', name: l('Export inquiry triage and CRM handoff', '外贸询盘分拣与 CRM 交接'),
    audience: l('Export sales team', '外贸销售团队'),
    summary: l('New inquiries from email and website forms are classified, summarized and written into CRM with a suggested next step.', '来自邮件和官网表单的新询盘被分类、摘要，并写入 CRM，附上建议的下一步。'),
    before: [l('Sales staff read each inquiry and copy product, country, quantity and contact details into CRM.', '业务员逐条阅读询盘，把产品、国家、数量和联系方式复制进 CRM。'), l('Inquiries that arrive overnight wait until the morning review.', '夜间到达的询盘要等到早上才处理。'), l('Priority depends on who reads the inbox first.', '优先级取决于谁先看到收件箱。')],
    workflow: [
      { title: l('Collect', '收集'), body: l('New inquiry emails and form submissions are collected into one queue.', '新询盘邮件和表单提交被收集到同一个队列。') },
      { title: l('Classify and extract', '分类与提取'), body: l('The workflow identifies product, country, quantity and intent, and extracts contact fields.', '工作流识别产品、国家、数量和意向，并提取联系字段。') },
      { title: l('Review', '复核'), body: l('Low-confidence items go to an exception queue; the salesperson checks the summary.', '低置信度条目进入异常队列，业务员核对摘要。') },
      { title: l('Hand off', '交接'), body: l('A CRM record is created or updated with a suggested next step and owner.', '创建或更新 CRM 记录，附上建议的下一步和负责人。') },
    ],
    after: [l('Every inquiry has a CRM record and an owner the same day.', '每条询盘当天都有 CRM 记录和负责人。'), l('Sales staff start from a summary instead of a raw email.', '业务员从摘要开始处理，而不是从原始邮件开始。'), l('Exceptions are visible instead of buried.', '异常条目清晰可见，不会被埋没。')],
    metrics: [{ value: l('18 → 8 min', '18 → 8 分钟'), label: l('Per inquiry, receipt to CRM entry', '每条询盘从收到到录入 CRM') }, { value: l('40 / week', '每周 40 条'), label: l('Sample inquiry volume', '示例询盘量') }, { value: l('~6.7 h', '约 6.7 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('At least 9 of 10 sample inquiries are classified correctly', '10 条样例询盘中至少 9 条分类正确'), l('No customer-facing reply is sent without approval', '未经确认不发送任何面向客户的回复'), l('Exception queue and runbook handed over', '交接异常队列和运行手册')],
    related: ['/services/foreign-trade/', '/workflows/inquiry-crm-handoff/', '/services/b2b/'],
  },
  {
    slug: 'cross-border-sku-listing', name: l('Cross-border SKU listing preparation', '跨境 SKU 上架准备'),
    audience: l('Cross-border e-commerce operations', '跨境电商运营'),
    summary: l('Product sheets become marketplace-ready listing drafts with attributes, checks for missing fields and operator approval.', '产品表转成可上架的 listing 草稿，补齐属性、检查缺失字段，并由运营确认。'),
    before: [l('Operators rewrite titles, bullets and attributes for each SKU and marketplace.', '运营为每个 SKU 和平台重写标题、卖点和属性。'), l('Missing attributes are found only after a listing is rejected.', '缺失属性往往在 listing 被拒后才发现。'), l('New product launches slow down when volume rises.', '上新量增加时，新品上架速度变慢。')],
    workflow: [
      { title: l('Import', '导入'), body: l('Product data is imported from the product sheet.', '从产品表导入产品数据。') },
      { title: l('Draft', '起草'), body: l('Listing titles, bullets and attributes are drafted for each target marketplace.', '为每个目标平台起草 listing 标题、卖点和属性。') },
      { title: l('Check', '检查'), body: l('Required fields, length limits and restricted claims are checked.', '检查必填字段、长度限制和受限表述。') },
      { title: l('Approve', '确认'), body: l('Operators review drafts and approve them before upload.', '运营审核草稿，确认后再上传。') },
    ],
    after: [l('Drafts arrive with missing fields already flagged.', '草稿到达时已标出缺失字段。'), l('Operators edit instead of writing from scratch.', '运营只需修改，不必从零撰写。'), l('Listing rules are written down and reused.', '上架规则被记录下来并重复使用。')],
    metrics: [{ value: l('25 → 10 min', '25 → 10 分钟'), label: l('Per SKU listing draft', '每个 SKU 上架草稿') }, { value: l('60 / week', '每周 60 个'), label: l('Sample SKU volume', '示例 SKU 数量') }, { value: l('~15 h', '约 15 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Drafts pass marketplace field checks on the sample set', '草稿在样例集上通过平台字段检查'), l('No listing is uploaded without operator approval', '未经运营确认不上传任何 listing'), l('Attribute mapping table handed over', '交接属性映射表')],
    related: ['/services/cross-border-ecommerce/', '/workflows/multilingual-sku-listing/', '/services/b2c/'],
  },
  {
    slug: 'agency-multi-client-reporting', name: l('Agency multi-client weekly reporting', '代运营多客户周报'),
    audience: l('E-commerce agency', '电商代运营'),
    summary: l('Store data for each client is collected into a report template with highlights and suggested actions for account managers.', '每个客户的店铺数据被汇总进报告模板，附上重点和建议动作，交给客户经理。'),
    before: [l('Account managers export data from several backends for each client.', '客户经理为每个客户从多个后台导出数据。'), l('Reports are formatted differently for each client by hand.', '每个客户的报告格式不同，都靠手工调整。'), l('Commentary is written late on Friday.', '报告解读常常拖到周五很晚才写。')],
    workflow: [
      { title: l('Collect', '收集'), body: l('Each client’s store exports are collected in a separate workspace.', '每个客户的店铺导出数据收集在独立工作区。') },
      { title: l('Fill template', '填入模板'), body: l('Metrics are placed into the client’s report template.', '指标填入该客户的报告模板。') },
      { title: l('Draft commentary', '起草解读'), body: l('Highlights, changes and suggested actions are drafted.', '起草重点、变化和建议动作。') },
      { title: l('Review', '审核'), body: l('The account manager reviews and edits before sending to the client.', '客户经理审核修改后再发给客户。') },
    ],
    after: [l('Report drafts are ready before the review meeting.', '报告草稿在复盘会前就准备好。'), l('Client data stays separated.', '客户数据保持隔离。'), l('Account managers focus on recommendations.', '客户经理把精力放在建议上。')],
    metrics: [{ value: l('90 → 35 min', '90 → 35 分钟'), label: l('Per client weekly report', '每份客户周报') }, { value: l('12 clients', '12 个客户'), label: l('Sample client portfolio', '示例客户数量') }, { value: l('~11 h', '约 11 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Report numbers match source exports on the sample set', '样例集上报告数字与源导出数据一致'), l('Account manager approves every client report', '每份客户报告由客户经理确认'), l('Template and workspace setup handed over', '交接模板和工作区设置')],
    related: ['/services/ecommerce-agencies/', '/services/b2c/', '/resources/'],
  },
  {
    slug: 'social-comment-lead-triage', name: l('Social comment and lead triage', '社媒评论与线索分拣'),
    audience: l('Social media and IP teams', '社媒与 IP 团队'),
    summary: l('Comments and messages across platforms are grouped into questions, leads and feedback, with reply drafts queued for approval.', '各平台的评论和消息被分成问题、线索和反馈，回复草稿排队等待确认。'),
    before: [l('Team members scroll through comments on each platform.', '团队成员在每个平台逐条翻看评论。'), l('Purchase and collaboration questions are missed.', '购买和合作的询问被漏掉。'), l('Replies are written one by one.', '回复逐条撰写。')],
    workflow: [
      { title: l('Collect', '收集'), body: l('Comments and messages are collected from the platforms in scope.', '从范围内的平台收集评论和消息。') },
      { title: l('Sort', '分拣'), body: l('Items are grouped by intent: question, lead, complaint, feedback or noise.', '按意图分组：问题、线索、投诉、反馈或无关内容。') },
      { title: l('Draft', '起草'), body: l('Reply drafts are prepared for questions and leads.', '为问题和线索准备回复草稿。') },
      { title: l('Approve and route', '确认与分流'), body: l('The team approves replies and routes leads to sales or partnerships.', '团队确认回复，并把线索转给销售或合作负责人。') },
    ],
    after: [l('Leads are listed with context every day.', '每天都有带背景信息的线索清单。'), l('Replies start from drafts.', '回复从草稿开始。'), l('Recurring questions feed the topic bank.', '反复出现的问题进入选题库。')],
    metrics: [{ value: l('35 → 14 min', '35 → 14 分钟'), label: l('Per batch of comments', '每批评论') }, { value: l('7 platforms', '7 个平台'), label: l('Platforms that can be covered', '可覆盖的平台') }, { value: l('~4 h', '约 4 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Lead detection reviewed on a labeled sample', '在已标注样例上检查线索识别效果'), l('No reply is posted without approval', '未经确认不发布任何回复'), l('Intent labels and review rules handed over', '交接意图标签和复核规则')],
    related: ['/services/social/', '/services/personal-team-ip/', '/services/social/tiktok/'],
  },
  {
    slug: 'b2b-rfq-brief', name: l('B2B RFQ brief and proposal draft', 'B2B 询价简报与方案草稿'),
    audience: l('B2B sales team', 'B2B 销售团队'),
    summary: l('RFQ emails and attachments are turned into structured briefs, and proposal drafts are prepared from approved templates.', '询价邮件和附件被整理成结构化简报，并用已审核模板准备方案草稿。'),
    before: [l('Sales staff read long RFQs and attachments to find requirements.', '销售阅读很长的询价和附件来找要求。'), l('Requirements are missed and clarified later.', '要求被遗漏，之后再来回确认。'), l('Proposals are copied from old files.', '方案从旧文件里复制修改。')],
    workflow: [
      { title: l('Receive', '接收'), body: l('RFQ emails and attachments are collected.', '收集询价邮件和附件。') },
      { title: l('Extract', '提取'), body: l('Quantities, specs, deadlines and compliance needs are extracted into a brief.', '把数量、规格、交期和合规要求提取成简报。') },
      { title: l('Draft', '起草'), body: l('A proposal draft is prepared from approved templates and price rules.', '用已审核模板和价格规则准备方案草稿。') },
      { title: l('Review', '审核'), body: l('The sales lead checks pricing and terms before sending.', '发送前由销售负责人核对价格和条款。') },
    ],
    after: [l('Each RFQ has a brief with open questions listed.', '每份询价都有简报，并列出待确认问题。'), l('Proposal drafts follow the approved structure.', '方案草稿遵循已审核的结构。'), l('Pricing decisions stay with people.', '定价决策仍由人来做。')],
    metrics: [{ value: l('30 → 12 min', '30 → 12 分钟'), label: l('Per RFQ brief', '每份询价简报') }, { value: l('25 / week', '每周 25 份'), label: l('Sample RFQ volume', '示例询价量') }, { value: l('~7.5 h', '约 7.5 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Extracted requirements match the source RFQ on the sample set', '样例集上提取的要求与原始询价一致'), l('No proposal is sent without sales lead approval', '未经销售负责人确认不发送任何方案'), l('Template library and review checklist handed over', '交接模板库和审核清单')],
    related: ['/services/b2b/', '/services/foreign-trade/', '/resources/rfp-checklist/'],
  },
  {
    slug: 'internal-knowledge-assistant', name: l('Internal knowledge assistant and approvals', '内部知识助手与审批流转'),
    audience: l('Company operations team', '公司运营团队'),
    summary: l('Staff ask questions against approved internal documents and get answers with sources, while approval requests are routed to owners.', '员工基于已审核的内部文档提问并获得附来源的回答，审批申请则流转给负责人。'),
    before: [l('Staff search drives and chats for SOPs.', '员工在网盘和聊天记录里找 SOP。'), l('Experienced staff answer the same questions repeatedly.', '有经验的同事反复回答同样的问题。'), l('Approvals wait for the right owner.', '审批要等找到对应负责人。')],
    workflow: [
      { title: l('Curate', '整理'), body: l('Document owners select and approve the knowledge sources.', '文档负责人挑选并确认知识来源。') },
      { title: l('Answer', '回答'), body: l('Questions are answered from approved documents with citations.', '基于已审核文档回答问题并附上引用。') },
      { title: l('Route', '流转'), body: l('Approval requests are routed to owners with context.', '审批申请连同背景流转给负责人。') },
      { title: l('Improve', '改进'), body: l('Unanswered questions are logged so owners can update documents.', '无法回答的问题被记录下来，便于负责人更新文档。') },
    ],
    after: [l('Answers cite the source document.', '回答会注明来源文档。'), l('Permissions keep documents within the right teams.', '权限控制让文档只在对应团队内可见。'), l('Document gaps become visible.', '文档缺口变得可见。')],
    metrics: [{ value: l('12 → 3 min', '12 → 3 分钟'), label: l('Per internal question', '每次内部提问') }, { value: l('80 / week', '每周 80 次'), label: l('Sample question volume', '示例提问量') }, { value: l('~12 h', '约 12 小时'), label: l('Illustrative weekly hours saved', '示意每周节省工时') }],
    acceptance: [l('Answers cite correct sources on the sample question set', '样例问题集上的回答引用正确来源'), l('Permission tests confirm access boundaries', '权限测试确认访问边界'), l('Source list and admin guide handed over', '交接来源清单和管理指南')],
    related: ['/services/internal-ai/', '/resources/security-boundaries/', '/capabilities/'],
  },
];

const benchNote = l('Example Benchmark: these scenarios are illustrative composites built from typical workflows. They are not client case studies, and the figures are planning estimates, not measured results.', '示例基准：这些场景是根据典型工作流整理的示意组合，不是客户案例；数字为规划估算，并非实测结果。');

export const casePages: PageDef[] = caseInputs.map((cs) => {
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
      { type: 'prose', eyebrow: BENCH, title: l('About this scenario', '关于这个场景'), paragraphs: [benchNote] },
      { type: 'cards', eyebrow: l('Before', '改造前'), title: l('How the work is usually done', '通常的做法'), cols: 3, items: cs.before.map((b, i) => ({ kicker: { en: 'Before 0' + (i + 1), zh: '改造前 0' + (i + 1) }, title: b, body: l('', '') })) },
      { type: 'steps', eyebrow: l('Workflow', '工作流'), title: l('How the workflow runs', '工作流如何运转'), items: cs.workflow },
      { type: 'cards', eyebrow: l('After', '改造后'), title: l('What changes for the team', '团队的变化'), cols: 3, items: cs.after.map((b, i) => ({ kicker: { en: 'After 0' + (i + 1), zh: '改造后 0' + (i + 1) }, title: b, body: l('', '') })) },
      { type: 'metrics', eyebrow: BENCH, title: l('Illustrative effort', '示意工时'), items: cs.metrics, note: benchNote },
      { type: 'checklist', eyebrow: l('Acceptance', '验收'), title: l('Example acceptance criteria', '示例验收标准'), items: cs.acceptance },
    ],
    faqs: [
      { q: l('Is this a real client project?', '这是真实客户项目吗？'), a: l('No. It is an Example Benchmark scenario that shows how a workflow could be designed and measured. Real results depend on your process, data and volume.', '不是。这是示例基准场景，用来展示工作流可以如何设计和衡量。真实结果取决于你的流程、数据和单量。') },
      { q: l('Can this scenario be adapted to our tools?', '这个场景能适配我们的工具吗？'), a: l('Usually yes. The pilot starts by mapping your current tools and steps, then adapts the workflow to them.', '通常可以。试点会先梳理你现有的工具和步骤，再把工作流适配进去。') },
    ],
    related: [...cs.related, '/cases/'].map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
  } satisfies PageDef;
});

const caseCards: Card[] = caseInputs.map((cs) => ({ kicker: { en: 'Example Benchmark · ' + cs.audience.en, zh: '示例基准 · ' + cs.audience.zh }, title: cs.name, body: cs.summary, href: '/cases/' + cs.slug + '/', footer: l('View scenario ↗', '查看场景 ↗') }));

export const casesHub: PageDef = {
  path: '/cases/',
  kind: 'hub',
  benchmark: true,
  metaTitle: l('Cases & Scenarios: Example Benchmarks and Efficiency | JumpFDE', '案例与场景：示例基准与实际增效｜JumpFDE'),
  metaDesc: l('Example Benchmark scenarios for export inquiries, SKU listings, agency reporting, social leads, B2B RFQs and internal knowledge, plus how AI workflows lower cost, cut handoff friction and lift per-person output.', '外贸询盘、SKU 上架、代运营报表、社媒线索、B2B 询价和内部知识的示例基准场景，以及 AI 工作流如何降低成本、减少沟通损耗、提高单位人效。'),
  eyebrow: l('Cases & scenarios', '案例与场景'),
  title: l('Example Benchmark scenarios and practical efficiency', '示例基准场景与实际增效'),
  lead: l('These scenarios show how workflows are designed, reviewed and measured. They are labeled Example Benchmark because they are illustrative, with no fabricated client names, logos or results.', '这些场景展示工作流如何设计、复核和衡量。它们标注为示例基准，因为内容是示意性的，不包含虚构的客户名称、标识或结果。'),
  chips: [BENCH, l('6 scenarios', '6 个场景'), l('Efficiency overview', '实际增效总览')],
  crumbs: [HOME, CASES],
  blocks: [
    { type: 'cards', eyebrow: BENCH, title: l('Scenario library', '场景库'), cols: 3, items: caseCards },
    { type: 'prose', id: undefined, eyebrow: l('ROI & efficiency', '实际增效'), title: l('Efficiency overview', '实际增效总览'), paragraphs: [l('AI workflow automation creates efficiency in three practical ways: it lowers the operating cost of repetitive work, it reduces the communication lost between people and tools, and it raises how much one person can complete. The sections below explain each, and the homepage calculator lets you estimate hours with your own numbers.', 'AI 工作流自动化主要通过三种实际方式带来增效：降低重复工作的运营成本，减少人和工具之间的沟通损耗，以及提高每个人能完成的工作量。下面分别说明，首页试算器可以用你自己的数字估算工时。')] } as PageDef['blocks'][number],
    { type: 'cards', id: 'impact', eyebrow: l('Three levers', '三个抓手'), title: l('Where efficiency comes from', '增效来自哪里'), cols: 3, items: [
      { title: l('Lower operating costs', '降低成本'), body: l('Routine preparation, copying and formatting are handled by the workflow, so the same volume needs fewer manual hours and fewer repeated corrections.', '常规的准备、复制和排版由工作流完成，同样的单量需要更少的人工工时和更少的反复修改。'), href: '#cost-reduction' },
      { title: l('Cut handoff friction', '减少沟通损耗'), body: l('Summaries, structured fields and clear owners travel with each item, so fewer questions bounce between sales, operations and support.', '每条任务都带着摘要、结构化字段和明确负责人，销售、运营和客服之间来回确认的问题更少。'), href: '#communication' },
      { title: l('Lift per-person output', '提高单位人效'), body: l('People review and decide instead of preparing, so each person can handle more inquiries, listings or reports in the same week.', '人们从准备转向复核和决策，同一个人在一周内能处理更多询盘、listing 或报告。'), href: '#productivity' },
    ] },
    { type: 'table', id: 'cost-reduction', eyebrow: l('Lower operating costs', '降低成本'), title: l('Lower operating costs', '降低成本'), lead: l('Cost falls when repeated manual steps are prepared automatically and mistakes are caught before they spread.', '当重复的手工步骤被自动准备好、错误在扩散前被发现时，成本就会下降。'), head: [l('Cost driver', '成本来源'), l('Manual pattern', '人工模式'), l('With a reviewed workflow', '使用带复核的工作流')], rows: [
      [l('Repetitive preparation', '重复准备'), l('Each item is prepared from scratch', '每条都从零准备'), l('Drafts are prepared and queued for review', '草稿自动准备好并排队等待复核')],
      [l('Rework', '返工'), l('Errors are found downstream', '错误在下游才被发现'), l('Checks flag missing fields and exceptions early', '检查提前标出缺失字段和异常')],
      [l('Tool switching', '工具切换'), l('Data is copied between tools', '数据在工具之间复制'), l('Tools are connected through the workflow', '工具通过工作流连接')],
    ], highlight: 2, note: benchNote },
    { type: 'table', id: 'communication', eyebrow: l('Cut handoff friction', '减少沟通损耗'), title: l('Cut handoff friction', '减少沟通损耗'), lead: l('Many delays come from asking for missing context. Structured handoffs carry the context with the item.', '很多延误来自补问缺失的背景。结构化交接会让背景信息跟着任务一起流转。'), head: [l('Handoff', '交接'), l('Common friction', '常见损耗'), l('Structured handoff', '结构化交接')], rows: [
      [l('Inquiry to sales', '询盘到销售'), l('Sales asks which product and market', '销售要追问是什么产品和市场'), l('Summary includes product, country and intent', '摘要包含产品、国家和意向')],
      [l('Operations to support', '运营到客服'), l('Support checks order status in another tool', '客服要到另一个工具查订单状态'), l('Reply draft already references order data', '回复草稿已引用订单数据')],
      [l('Account change', '客户更换负责人'), l('Context is scattered in chats', '背景散落在聊天记录里'), l('Handoff note lists decisions and open tasks', '交接记录列出决策和未完成任务')],
    ], highlight: 2 },
    { type: 'cards', id: 'productivity', eyebrow: l('Lift per-person output', '提高单位人效'), title: l('Lift per-person output', '提高单位人效'), cols: 3, items: [
      { kicker: l('Review, not retype', '复核，而不是重录'), title: l('More items per hour', '每小时处理更多条目'), body: l('When drafts and summaries are ready, a person spends minutes reviewing instead of preparing.', '草稿和摘要准备好后，人工只需几分钟复核，而不用从头准备。') },
      { kicker: l('Exception focus', '聚焦异常'), title: l('Attention on hard cases', '把注意力放在难处理的情况'), body: l('Routine items move quickly, and people focus on exceptions that need judgment.', '常规条目快速流转，人工专注于需要判断的异常。') },
      { kicker: l('Estimate it', '自己估算'), title: l('Hours & ROI calculator', '工时与 ROI 试算器'), body: l('Enter your weekly volume and minutes per item on the homepage calculator to estimate hours saved.', '在首页试算器中输入每周单量和每条耗时，估算可节省的工时。'), href: '/#calculator', footer: l('Open calculator ↗', '打开试算器 ↗') },
    ] },
  ],
  faqs: [
    { q: l('Why are these labeled Example Benchmark?', '为什么标注为示例基准？'), a: l('Because they are illustrative scenarios, not published client case studies. We do not invent client names, logos or results.', '因为它们是示意场景，不是公开的客户案例。我们不会虚构客户名称、标识或结果。') },
    { q: l('How do we estimate our own efficiency?', '如何估算我们自己的增效？'), a: l('Use the weekly hours calculator on the homepage with your volume and current handling time, then validate the estimate during a pilot with real items.', '在首页的每周工时试算器中输入你的单量和当前处理时间，再在试点中用真实条目验证估算。') },
  ],
  related: ['/capabilities/', '/compare/', '/insights/', '/resources/'].map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
};
