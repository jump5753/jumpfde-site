import type { L, PageDef } from './types';

const l = (en: string, zh: string): L => ({ en, zh });
const HOME = { name: l('Home', '首页'), path: '/' };
const INS = { name: l('Insights', '改造洞察'), path: '/insights/' };

interface Article {
  slug: string;
  category: L;
  title: L;
  metaDesc: L;
  lead: L;
  sections: { h: L; p: L[]; callout?: L }[];
  faqs: { q: L; a: L }[];
  related: string[];
}

const articles: Article[] = [
  {
    slug: 'what-is-fde-ai-transformation', category: l('Foundations', '基础概念'),
    title: l('What is FDE AI transformation?', '什么是 FDE AI 改造？'),
    metaDesc: l('A plain definition of forward-deployed engineering (FDE) for AI transformation: working inside the business process, building workflows on real tools, and handing them over.', '用通俗语言解释 AI 改造中的前置部署工程（FDE）：深入业务流程，在真实工具上搭建工作流，并完成交接。'),
    lead: l('FDE AI transformation means an engineer works directly with the team that owns a process, builds AI workflows on the tools that team already uses, and hands the result over so the team can run it.', 'FDE AI 改造，是指工程师直接和负责某条流程的团队一起工作，在团队已经在用的工具上搭建 AI 工作流，并把成果交接给团队自己运行。'),
    sections: [
      { h: l('Definition', '定义'), p: [l('Forward-deployed engineering (FDE) is a delivery model where the builder sits close to the users and the real workflow instead of delivering a generic product from a distance. Applied to AI, it means mapping a specific business process, connecting its tools and data, adding AI where it saves preparation time, and keeping people in control of decisions.', '前置部署工程（FDE）是一种交付模式：搭建者贴近使用者和真实工作流，而不是远远地交付一个通用产品。用在 AI 上，就是梳理一条具体业务流程，连接其中的工具和数据，在能节省准备时间的环节加入 AI，并让人始终掌控决策。'), l('For export, cross-border e-commerce and agency teams, typical processes include inquiry handling, listing preparation, customer messages, reporting and internal knowledge lookup.', '对外贸、跨境电商和代运营团队来说，典型流程包括询盘处理、上架准备、客户消息、报表和内部知识查询。')] },
      { h: l('How it differs from buying a tool', '和购买工具有什么不同'), p: [l('A SaaS tool gives you features and expects your process to fit them. An FDE engagement starts from your process and configures or builds the connections, prompts, checks and review steps around it. The output is a working workflow plus documentation, not only a license.', 'SaaS 工具提供的是功能，并希望你的流程去适应它。FDE 合作从你的流程出发，围绕它配置或搭建连接、提示词、检查和复核步骤。交付的是可运行的工作流加文档，而不只是一个授权。')] },
      { h: l('What a good first project looks like', '好的第一个项目是什么样'), p: [l('Choose one workflow that is frequent, rule-based enough to describe, and easy to check. Measure the current handling time, run the new workflow side by side, and agree acceptance criteria before building.', '选一条频率高、规则足够清楚、容易检查的工作流。先测量当前处理时间，让新工作流并行运行，并在搭建前约定验收标准。')], callout: l('Start small: one workflow, one owner, one acceptance checklist.', '从小处开始：一条工作流、一个负责人、一份验收清单。') },
      { h: l('Why handover matters', '为什么交接很重要'), p: [l('A workflow that only the builder understands becomes a dependency. Handover includes source, configuration, a runbook and review guidelines, so the team can adjust prompts and rules as the business changes.', '只有搭建者懂的工作流会变成依赖。交接包括源码、配置、运行手册和复核规范，这样业务变化时团队可以自己调整提示词和规则。')] },
    ],
    faqs: [
      { q: l('Is FDE the same as outsourcing development?', 'FDE 和外包开发一样吗？'), a: l('Not quite. Outsourcing usually delivers a specification written in advance. FDE works inside the process, adjusts as real cases appear, and includes handover of the working system.', '不完全一样。外包通常按事先写好的需求交付。FDE 在流程内部工作，根据真实情况调整，并包含对可运行系统的交接。') },
      { q: l('Does FDE AI replace staff?', 'FDE AI 会取代员工吗？'), a: l('The goal is to remove repetitive preparation so staff can review, decide and serve customers. Customer-facing outputs stay under human approval by default.', '目标是去掉重复的准备工作，让员工去复核、决策和服务客户。面向客户的输出默认由人工确认。') },
    ],
    related: ['/capabilities/', '/services/', '/compare/vs-traditional-outsourcing/'],
  },
  {
    slug: 'human-in-the-loop-review', category: l('Foundations', '基础概念'),
    title: l('Human-in-the-loop review: where people should stay in an AI workflow', '人工复核：AI 工作流中哪些环节应该由人把关'),
    metaDesc: l('How to design human review in AI workflows: review every item, sampling, or exception queues, and which outputs should always need approval.', '如何在 AI 工作流中设计人工复核：逐条复核、抽检或异常队列，以及哪些输出必须始终经过确认。'),
    lead: l('Human-in-the-loop review keeps AI workflows reliable. The question is not whether people review, but which items they review and how.', '人工复核让 AI 工作流保持可靠。问题不在于要不要人复核，而在于人复核哪些条目、怎么复核。'),
    sections: [
      { h: l('Three review modes', '三种复核模式'), p: [l('Review every item: a person approves each output. This fits customer-facing replies, quotes and published content.', '逐条复核：每一条输出都由人工确认。适合面向客户的回复、报价和发布内容。'), l('Sampling: a person checks a share of outputs on a schedule. This fits internal summaries and reports once quality is stable.', '抽检：人工按计划检查一部分输出。适合质量稳定后的内部摘要和报表。'), l('Exception queue only: the workflow handles confident items and sends uncertain ones to a person. This fits classification and routing.', '仅异常队列：工作流处理有把握的条目，把不确定的交给人工。适合分类和分流。')] },
      { h: l('Outputs that should always need approval', '必须始终确认的输出'), p: [l('Anything that commits the company: prices, contract terms, refunds, public posts and messages to customers or communities. Automation can prepare these, but a person should approve them.', '任何代表公司做出承诺的内容：价格、合同条款、退款、公开帖子，以及发给客户或社区的消息。自动化可以准备这些内容，但应由人工确认。')] },
      { h: l('Designing the review screen', '设计复核界面'), p: [l('Reviewers need the source item, the draft, the reason for any flag, and a quick way to approve, edit or reject. If review takes as long as doing the work, the workflow has not saved time.', '复核的人需要看到原始条目、草稿、被标记的原因，以及快速确认、修改或驳回的方式。如果复核和自己做一样久，工作流就没有节省时间。')], callout: l('Measure review time, not only generation time.', '不只测量生成时间，也要测量复核时间。') },
      { h: l('Using review feedback', '利用复核反馈'), p: [l('Edits made during review show where prompts, rules or source data need improvement. Logging them turns review into a tuning loop.', '复核时的修改能说明提示词、规则或源数据哪里需要改进。把这些修改记录下来，复核就变成了持续调优的循环。')] },
    ],
    faqs: [
      { q: l('Can review be removed later?', '以后可以取消复核吗？'), a: l('For low-risk internal outputs, review can move from every item to sampling. For commitments to customers, keeping approval is usually the safer choice.', '对低风险的内部输出，可以从逐条复核改为抽检。对向客户做出的承诺，保留确认通常更稳妥。') },
    ],
    related: ['/capabilities/', '/resources/acceptance-handoff/', '/insights/acceptance-criteria-for-ai-delivery/'],
  },
  {
    slug: 'export-inquiry-automation', category: l('Export & B2B', '外贸与 B2B'),
    title: l('Automating export inquiry handling without losing the personal reply', '外贸询盘处理自动化，同时保留有温度的回复'),
    metaDesc: l('A practical guide to export inquiry automation: triage, field extraction, CRM handoff, quotation drafts and follow-up reminders with salesperson review.', '外贸询盘自动化实用指南：分拣、字段提取、CRM 交接、报价草稿和跟进提醒，由业务员复核。'),
    lead: l('Export inquiries are valuable and time-sensitive. Automation helps when it prepares the work quickly and leaves the reply to the salesperson.', '外贸询盘很有价值，而且时效性强。自动化的价值在于快速准备好工作，把回复留给业务员。'),
    sections: [
      { h: l('Map the inquiry path', '梳理询盘路径'), p: [l('List where inquiries arrive, who reads them, what fields are copied into CRM, and how follow-ups are scheduled. The map shows which step costs the most time.', '列出询盘从哪里来、谁来看、哪些字段要复制进 CRM、跟进如何安排。这张图能看出哪一步最耗时。')] },
      { h: l('Classify and extract', '分类与提取'), p: [l('A workflow can identify the product, country, quantity, target price and intent, and extract contact details. Items with missing or conflicting information go to an exception queue.', '工作流可以识别产品、国家、数量、目标价和意向，并提取联系方式。信息缺失或冲突的条目进入异常队列。')] },
      { h: l('Prepare quotations and follow-ups', '准备报价与跟进'), p: [l('With product and price sheets connected, the workflow can draft a quotation and suggest follow-up timing based on the CRM stage. The salesperson checks price, terms and tone.', '连接产品和价格表后，工作流可以起草报价，并根据 CRM 阶段建议跟进时间。价格、条款和语气由业务员核对。')], callout: l('Never let an automated quote go out without a price check.', '任何自动生成的报价，发出前都必须核对价格。') },
      { h: l('Measure the pilot', '衡量试点'), p: [l('Track minutes per inquiry, share of inquiries entered into CRM the same day, and classification accuracy on a sample. Compare with the baseline recorded before the pilot.', '记录每条询盘的处理分钟数、当天录入 CRM 的询盘比例，以及样例上的分类准确率，并与试点前记录的基线对比。')] },
    ],
    faqs: [
      { q: l('Can this work with our existing CRM?', '能和我们现有的 CRM 配合吗？'), a: l('Usually yes, if the CRM supports import, email integration or an API. The pilot checks this during process mapping.', '通常可以，只要 CRM 支持导入、邮件集成或 API。试点会在梳理流程时确认这一点。') },
    ],
    related: ['/services/foreign-trade/', '/cases/export-inquiry-crm-handoff/', '/workflows/inquiry-crm-handoff/'],
  },
  {
    slug: 'cross-border-listing-workflow', category: l('Cross-border', '跨境电商'),
    title: l('A listing workflow for cross-border SKUs', '跨境 SKU 的上架工作流'),
    metaDesc: l('How to build a cross-border listing workflow: product data import, marketplace drafts, attribute checks, restricted claims and operator approval.', '如何搭建跨境上架工作流：产品数据导入、平台草稿、属性检查、受限表述和运营确认。'),
    lead: l('Listing preparation is repetitive but detail-sensitive. A good workflow drafts listings and checks them, while operators keep control of what goes live.', '上架准备重复但讲究细节。好的工作流负责起草和检查 listing，上线什么仍由运营掌控。'),
    sections: [
      { h: l('Start from clean product data', '从干净的产品数据开始'), p: [l('The quality of listing drafts depends on the product sheet. Agree on required fields such as material, size, variants and key selling points before automating.', 'listing 草稿的质量取决于产品表。自动化之前，先约定材质、尺寸、变体和核心卖点等必填字段。')] },
      { h: l('Draft per marketplace', '按平台起草'), p: [l('Each marketplace has its own title length, attribute set and style. The workflow maps product fields to each marketplace template and drafts titles and bullets accordingly.', '每个平台都有自己的标题长度、属性集和风格。工作流把产品字段映射到各平台模板，并据此起草标题和卖点。')] },
      { h: l('Check before review', '复核前先检查'), p: [l('Automatic checks catch missing attributes, length violations and restricted claims, so operators review drafts that are already complete.', '自动检查会发现缺失属性、长度超限和受限表述，让运营审核的是已经完整的草稿。')], callout: l('Checks reduce review time; they do not replace approval.', '检查能减少复核时间，但不能替代确认。') },
      { h: l('Keep a mapping table', '维护映射表'), p: [l('A documented attribute mapping table lets the team add marketplaces or categories later without rebuilding the workflow.', '有文档记录的属性映射表，让团队以后可以增加平台或类目，而不用重建工作流。')] },
    ],
    faqs: [
      { q: l('Can one workflow cover several marketplaces?', '一条工作流能覆盖多个平台吗？'), a: l('Yes, if each marketplace has its own template and attribute mapping. New marketplaces are added by extending the mapping table rather than rebuilding the workflow.', '可以，只要每个平台有自己的模板和属性映射。新增平台时扩展映射表即可，不需要重建工作流。') },
    ],
    related: ['/services/cross-border-ecommerce/', '/cases/cross-border-sku-listing/', '/workflows/multilingual-sku-listing/'],
  },
  {
    slug: 'social-automation-boundaries', category: l('Social', '社媒'),
    title: l('Social media automation: useful workflows and clear boundaries', '社媒自动化：有用的工作流与清晰的边界'),
    metaDesc: l('What social media automation should and should not do on Instagram, Xiaohongshu, Douyin, TikTok, Facebook, WeChat Channels and Reddit.', '在 Instagram、小红书、抖音、TikTok、Facebook、视频号和 Reddit 上，社媒自动化应该做什么、不应该做什么。'),
    lead: l('Social automation is useful for planning, drafting, sorting and reporting. It becomes risky when it imitates engagement or posts without review.', '社媒自动化在策划、起草、分拣和报表上很有用。当它模拟互动或未经审核就发布时，就会带来风险。'),
    sections: [
      { h: l('Useful workflows', '有用的工作流'), p: [l('Topic research from comments, caption and script drafts, adapting content to each platform, sorting comments into questions and leads, and weekly performance summaries.', '从评论中做选题调研，起草文案和脚本，把内容适配到各平台，把评论分成问题和线索，以及每周表现摘要。')] },
      { h: l('Platform differences', '平台差异'), p: [l('Xiaohongshu rewards search-friendly, useful notes. TikTok and Douyin center on short video and fast comment flow. Facebook still matters for B2B lead forms and groups. Reddit communities reject promotional replies, so listening and careful, approved responses matter more than volume.', '小红书偏好利于搜索、有用的笔记。TikTok 和抖音以短视频和快速流动的评论为主。Facebook 对 B2B 表单线索和小组仍然重要。Reddit 社区排斥推广式回复，所以倾听和谨慎、经确认的回应比数量更重要。')] },
      { h: l('Boundaries', '边界'), p: [l('No fake likes, follows or comments, no bulk unsolicited messages, and no automated posting where a person has asked to review. Platform rules should be part of the review checklist.', '不做虚假点赞、关注或评论，不批量发送未经请求的消息，在需要人工审核的地方不自动发布。平台规则应写进复核清单。')], callout: l('Automate preparation and sorting, not trust.', '自动化准备和分拣，不要自动化信任。') },
    ],
    faqs: [
      { q: l('Can replies be fully automated?', '回复可以完全自动化吗？'), a: l('For routine internal sorting, yes. For public replies, approval by a person is the default because tone and context matter.', '对内部的常规分拣可以。对公开回复，默认由人工确认，因为语气和语境很重要。') },
    ],
    related: ['/services/social/', '/services/social/reddit/', '/cases/social-comment-lead-triage/'],
  },
  {
    slug: 'geo-for-b2b-websites', category: l('SEO & GEO', 'SEO 与 GEO'),
    title: l('GEO for B2B websites: being cited by AI search engines', 'B2B 网站的 GEO：如何被 AI 搜索引擎引用'),
    metaDesc: l('Generative engine optimization (GEO) for B2B sites: clear definitions, structured data, llms.txt, consistent facts and pages that answer buyer questions.', 'B2B 网站的生成式引擎优化（GEO）：清晰定义、结构化数据、llms.txt、一致的事实，以及能回答买家问题的页面。'),
    lead: l('Generative engine optimization (GEO) helps AI search engines such as ChatGPT, Perplexity and Google AI Overviews understand, trust and cite a website.', '生成式引擎优化（GEO）帮助 ChatGPT、Perplexity 和 Google AI 概览等 AI 搜索引擎理解、信任并引用一个网站。'),
    sections: [
      { h: l('Write definitions that can be quoted', '写出可以被引用的定义'), p: [l('AI engines often quote short, self-contained explanations. Each service page should state what the service is, who it is for and how it works in one clear paragraph.', 'AI 引擎经常引用简短、独立完整的解释。每个服务页面都应该用一段清楚的话说明服务是什么、适合谁、如何运作。')] },
      { h: l('Use structured data', '使用结构化数据'), p: [l('JSON-LD for Organization, Person, Service, BreadcrumbList, Article and FAQPage helps machines identify entities and relationships. It should match the visible content.', 'Organization、Person、Service、BreadcrumbList、Article 和 FAQPage 的 JSON-LD 帮助机器识别实体和关系。它应与页面可见内容一致。')] },
      { h: l('Publish llms.txt and keep facts consistent', '发布 llms.txt 并保持事实一致'), p: [l('An llms.txt file gives AI crawlers a concise directory of key pages. Names, service descriptions and contact details should be consistent across pages, structured data and profiles.', 'llms.txt 文件为 AI 爬虫提供关键页面的简明目录。名称、服务描述和联系方式应在页面、结构化数据和各平台资料中保持一致。')], callout: l('Consistency is a trust signal for both search engines and AI engines.', '一致性对搜索引擎和 AI 引擎都是信任信号。') },
      { h: l('Answer buyer questions', '回答买家的问题'), p: [l('Comparison tables, acceptance criteria, pricing questions and FAQs match the questions buyers ask AI assistants. Pages that answer them directly are easier to cite.', '对比表、验收标准、价格问题和常见问答，对应买家向 AI 助手提出的问题。直接回答这些问题的页面更容易被引用。')] },
    ],
    faqs: [
      { q: l('Does GEO replace SEO?', 'GEO 会取代 SEO 吗？'), a: l('No. GEO builds on SEO basics such as crawlable pages, clear titles, internal links and sitemaps, and adds structure and clarity for AI answers.', '不会。GEO 建立在可抓取页面、清晰标题、内部链接和站点地图等 SEO 基础之上，并为 AI 回答增加结构和清晰度。') },
    ],
    related: ['/workflows/seo-geo-growth-pipeline/', '/insights/', '/services/'],
  },
  {
    slug: 'acceptance-criteria-for-ai-delivery', category: l('Delivery', '交付'),
    title: l('Acceptance criteria for AI workflow delivery', 'AI 工作流交付的验收标准'),
    metaDesc: l('How to define acceptance criteria for AI workflows: sample sets, accuracy thresholds, review rules, exception handling, documentation and handover.', '如何为 AI 工作流定义验收标准：样例集、准确率门槛、复核规则、异常处理、文档和交接。'),
    lead: l('AI outputs are probabilistic, so acceptance should be defined with sample sets and thresholds rather than a single pass or fail demo.', 'AI 输出具有概率性，所以验收应该用样例集和门槛来定义，而不是一次通过或不通过的演示。'),
    sections: [
      { h: l('Build a sample set', '建立样例集'), p: [l('Collect real items that represent normal cases, edge cases and past mistakes. Both sides agree on the expected result for each item.', '收集能代表正常情况、边界情况和过往错误的真实条目。双方对每条的预期结果达成一致。')] },
      { h: l('Set thresholds per output', '为每类输出设定门槛'), p: [l('Classification may need a high accuracy threshold, while drafts may be judged by how much editing reviewers need. Define the measure for each output type.', '分类可能需要较高的准确率门槛，草稿则可以按复核人员需要修改的程度来判断。为每类输出定义衡量方式。')] },
      { h: l('Include operations criteria', '纳入运营标准'), p: [l('Acceptance also covers exception queues, logs, permissions, rollback and documentation. A workflow that works only in a demo is not ready.', '验收还包括异常队列、日志、权限、回滚和文档。只能在演示中运行的工作流还不能交付。')], callout: l('Accept the workflow and the handover, not only the output.', '验收的是工作流和交接，而不只是输出结果。') },
      { h: l('Record the result', '记录结果'), p: [l('An acceptance record lists the sample set, results, known limitations and agreed follow-ups. It becomes the baseline for later tuning.', '验收记录列出样例集、结果、已知限制和约定的后续事项，成为之后调优的基线。')] },
    ],
    faqs: [
      { q: l('What if the threshold is not met?', '如果没达到门槛怎么办？'), a: l('Review the failing items, adjust prompts, rules or data, and rerun the sample set. Known limitations are documented if they cannot be fixed within scope.', '检查未通过的条目，调整提示词、规则或数据，再重新跑样例集。如果在范围内无法修复，就把已知限制记录下来。') },
    ],
    related: ['/resources/acceptance-handoff/', '/capabilities/', '/insights/human-in-the-loop-review/'],
  },
  {
    slug: 'roi-hours-estimation', category: l('ROI', '增效'),
    title: l('Estimating hours saved by an AI workflow', '估算 AI 工作流能节省多少工时'),
    metaDesc: l('A simple method to estimate weekly hours saved by AI workflow automation: volume, current minutes, pilot minutes including review, and validation during a pilot.', '估算 AI 工作流自动化每周节省工时的简单方法：单量、当前分钟数、包含复核的试点分钟数，以及试点期间的验证。'),
    lead: l('Hours saved can be estimated with three numbers: weekly volume, current minutes per item, and minutes per item with the workflow including review.', '节省的工时可以用三个数字估算：每周单量、当前每条耗时，以及使用工作流后包含复核的每条耗时。'),
    sections: [
      { h: l('The basic formula', '基本公式'), p: [l('Weekly hours saved ≈ weekly volume × (current minutes − workflow minutes including review) ÷ 60. Include review time, otherwise the estimate is too optimistic.', '每周节省工时 ≈ 每周单量 ×（当前分钟数 − 包含复核的工作流分钟数）÷ 60。要计入复核时间，否则估算会过于乐观。')], callout: l('Example: 40 inquiries × (18 − 8 minutes) ÷ 60 ≈ 6.7 hours per week (Example Benchmark).', '示例：每周 40 条询盘 ×（18 − 8 分钟）÷ 60 ≈ 6.7 小时（示例基准）。') },
      { h: l('Convert hours into capacity', '把工时换算成产能'), p: [l('Divide saved hours by the workflow minutes per item to estimate how many additional items the team could handle in the same week.', '用节省的工时除以工作流每条耗时，可以估算团队在同一周内还能多处理多少条。')] },
      { h: l('Include costs', '计入成本'), p: [l('Compare saved hours with build cost, model and tool usage, and ongoing maintenance. A pilot should make these costs visible.', '把节省的工时与搭建成本、模型和工具用量以及后续维护做比较。试点应该让这些成本变得清楚。')] },
      { h: l('Validate with real items', '用真实条目验证'), p: [l('Estimates are planning tools. During a pilot, measure actual handling and review time on real items and update the estimate.', '估算是规划工具。试点期间，用真实条目测量实际处理和复核时间，并更新估算。')] },
    ],
    faqs: [
      { q: l('Where is the calculator?', '试算器在哪里？'), a: l('The weekly hours calculator is on the JumpFDE homepage in the scenario benchmarks section.', '每周工时试算器在 JumpFDE 首页的场景样例板块。') },
    ],
    related: ['/cases/#impact', '/#calculator', '/insights/acceptance-criteria-for-ai-delivery/'],
  },
  {
    slug: 'internal-ai-governance', category: l('Internal AI', '内部 AI'),
    title: l('Internal AI collaboration: knowledge, permissions and approvals', '内部 AI 协作：知识、权限与审批'),
    metaDesc: l('How companies can introduce internal AI assistants safely: approved knowledge sources, citations, permissions, approval routing and logging.', '公司如何安全地引入内部 AI 助手：已审核的知识来源、引用、权限、审批流转和日志。'),
    lead: l('Internal AI assistants are useful when they answer from approved sources, respect permissions and leave decisions to the right owners.', '内部 AI 助手在基于已审核来源回答、遵守权限并把决策留给对应负责人时才真正有用。'),
    sections: [
      { h: l('Approved knowledge sources', '已审核的知识来源'), p: [l('Choose which documents the assistant can use, and have document owners approve them. Outdated drafts should be excluded.', '选定助手可以使用哪些文档，并由文档负责人确认。过时的草稿应排除在外。')] },
      { h: l('Answers with sources', '附来源的回答'), p: [l('Citations let staff check an answer quickly. Questions that cannot be answered should be logged for document owners.', '引用让员工能快速核对回答。无法回答的问题应记录给文档负责人。')] },
      { h: l('Permissions', '权限'), p: [l('The assistant should respect existing access rules so that each team only sees documents it is allowed to see.', '助手应遵守现有的访问规则，让每个团队只能看到它有权看到的文档。')], callout: l('Test permissions with accounts from different teams before launch.', '上线前用不同团队的账号测试权限。') },
      { h: l('Approvals and logs', '审批与日志'), p: [l('Approval routing should send requests to the right owner with context, and logs should record what was asked, answered and approved.', '审批流转应把申请连同背景发给对应负责人，日志应记录提问、回答和审批的内容。')] },
    ],
    faqs: [
      { q: l('Can internal AI make approvals itself?', '内部 AI 可以自己做审批吗？'), a: l('No. It can prepare context and route requests, but approval decisions stay with the responsible person.', '不可以。它可以准备背景并流转申请，但审批决定仍由负责人做出。') },
    ],
    related: ['/services/internal-ai/', '/resources/security-boundaries/', '/cases/internal-knowledge-assistant/'],
  },
];

export const insightPages: PageDef[] = articles.map((a) => {
  const path = '/insights/' + a.slug + '/';
  return {
    path,
    kind: 'article',
    metaTitle: { en: a.title.en + ' | JumpFDE Insights', zh: a.title.zh + '｜JumpFDE 改造洞察' },
    metaDesc: a.metaDesc,
    eyebrow: { en: 'Insights · ' + a.category.en, zh: '改造洞察 · ' + a.category.zh },
    title: a.title,
    lead: a.lead,
    chips: [a.category, l('Updated 2026-12-28', '更新于 2026-12-28'), l('By junbaby', '作者 junbaby')],
    crumbs: [HOME, INS, { name: a.title, path }],
    blocks: a.sections.map((s) => ({ type: 'prose', title: s.h, paragraphs: s.p, callout: s.callout })),
    faqs: a.faqs,
    related: a.related.map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
    article: { datePublished: '2026-12-28', keywords: [a.category] },
  } satisfies PageDef;
});

export const insightList = articles.map((a) => ({ slug: a.slug, path: '/insights/' + a.slug + '/', category: a.category, title: a.title, lead: a.lead }));

export const insightsHub: PageDef = {
  path: '/insights/',
  kind: 'hub',
  metaTitle: l('Insights: AI Transformation Guides for Export, Cross-Border & Ops | JumpFDE', '改造洞察：外贸、跨境与运营团队的 AI 改造指南｜JumpFDE'),
  metaDesc: l('Guides on FDE AI transformation, human-in-the-loop review, export inquiry automation, listing workflows, social automation boundaries, GEO, acceptance criteria, ROI estimation and internal AI governance.', '关于 FDE AI 改造、人工复核、外贸询盘自动化、上架工作流、社媒自动化边界、GEO、验收标准、ROI 估算和内部 AI 治理的指南。'),
  eyebrow: l('Insights', '改造洞察'),
  title: l('Guides for planning, delivering and measuring AI workflows', '规划、交付和衡量 AI 工作流的指南'),
  lead: l('Practical articles on how AI workflows are scoped, reviewed, accepted and measured, written for export, cross-border e-commerce, agency and operations teams.', '关于 AI 工作流如何界定范围、复核、验收和衡量的实用文章，写给外贸、跨境电商、代运营和运营团队。'),
  chips: [l(articles.length + ' guides', articles.length + ' 篇指南'), l('EN / 中文', '中英双语')],
  crumbs: [HOME, INS],
  blocks: [
    { type: 'cards', eyebrow: l('All guides', '全部指南'), title: l('Latest guides', '最新指南'), cols: 3, items: insightList.map((a) => ({ kicker: a.category, title: a.title, body: a.lead, href: a.path, footer: l('Read guide ↗', '阅读指南 ↗') })) },
  ],
  related: ['/services/', '/cases/', '/resources/', '/compare/'].map((p) => ({ title: l('', ''), desc: l('', ''), href: p })),
};
