import { getCollection } from 'astro:content';
import { SITE_URL, BRAND, CONTACT, absoluteUrl, localePath, type Locale } from './site';
import { t } from './i18n';

const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#founder`;
const SITE_ID = `${SITE_URL}/#website`;
const OG_IMAGE = absoluteUrl('/og-jumpfde.png');
/** Site-wide content date. Kept identical to the sitemap <lastmod> (astro.config.mjs). */
export const SITE_UPDATED = '2026-12-28';

// 页面常把 SEO title 直接当实体名传进来，带着「| JumpFDE」「｜JumpFDE 改造洞察」这类站名后缀。
// 实体名与面包屑名只要页面本身的名字，站名属于 Organization / WebSite，不该混进去。
export function stripSiteSuffix(name: string): string {
  return name.replace(/\s*[|｜]\s*JumpFDE(?:\s+[^|｜]+)?\s*$/i, '').trim() || name;
}

const lang = (locale: Locale) => (locale === 'zh' ? 'zh-Hans' : 'en');

const speakable = {
  '@type': 'SpeakableSpecification',
  cssSelector: ['h1', '.geo-answer'],
};

const pageImage = {
  '@type': 'ImageObject',
  url: OG_IMAGE,
  width: 1200,
  height: 630,
};

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND,
    url: SITE_URL + '/',
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: absoluteUrl('/favicon.svg'),
      contentUrl: absoluteUrl('/favicon.svg'),
      caption: BRAND,
    },
    email: CONTACT.email,
    description:
      'Enterprise FDE AI transformation and custom workflow delivery for export, cross-border e-commerce, and agency operations teams, connecting lead gen, CRM, warehousing, and product-testing workflows, plus AI digital employees across 10 business domains for manufacturing and industrial-trade companies.',
    founder: { '@id': PERSON_ID },
    sameAs: [CONTACT.github, CONTACT.x],
    image: { '@id': `${SITE_URL}/#logo` },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: CONTACT.email,
      availableLanguage: ['English', 'Chinese'],
    },
  };
}

export function person() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'JumpFDE',
    alternateName: 'junbaby',
    jobTitle: 'Independent Forward-Deployed Engineer (FDE AI)',
    url: SITE_URL + '/',
    email: CONTACT.email,
    worksFor: { '@id': ORG_ID },
    sameAs: [CONTACT.github, CONTACT.x],
    knowsAbout: [
      'Enterprise FDE AI transformation',
      'Forward-deployed engineering',
      'AI workflow automation',
      'Human-in-the-loop review',
      'CRM & ERP automation',
      'Cross-border e-commerce & warehousing operations',
      'Product-testing workflows',
      'SEO',
      'Generative engine optimization (GEO)',
    ],
  };
}

export function website(locale: Locale) {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: BRAND,
    url: SITE_URL + '/',
    inLanguage: ['en', 'zh-Hans'],
    publisher: { '@id': ORG_ID },
    ...(locale === 'zh' ? {} : {}),
  };
}

export async function service(locale: Locale) {
  const zh = locale === 'zh';
  const workflows = (await getCollection('workflows', (e) => e.data.locale === locale)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  const engagementOffers = zh
    ? [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '轻量陪跑与流程诊断（2–4 周）',
            description: '面向内部已有执行人员的团队：梳理现状流程、选定高 ROI 试点、建立提示词与人工复核规范并每周调优。',
            url: absoluteUrl(localePath(locale, '/')) + '#engagement',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '端到端定制工作流交付（3–6 周）',
            description: '连接获客、CRM、仓储和测品系统的生产级 AI 工作流开发，含异常队列、审计日志、源码账号归属与团队交接。',
            url: absoluteUrl(localePath(locale, '/')) + '#engagement',
          },
        },
      ]
    : [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Advisory & Workflow Sprint (2–4 weeks)',
            description: 'Process mapping, pilot ROI scoping, prompt and human-review rulebook, and weekly coaching for teams with in-house operators.',
            url: absoluteUrl(localePath(locale, '/')) + '#engagement',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'End-to-End Custom Workflow Delivery (3–6 weeks)',
            description: 'Production AI workflow engineering connecting lead gen, CRM, warehousing, and product-testing systems with exception queues, audit logs, and full team handover.',
            url: absoluteUrl(localePath(locale, '/')) + '#engagement',
          },
        },
      ];

  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/#service`,
    name: zh ? '企业 FDE AI 改造与自动化服务' : 'Enterprise FDE AI Transformation & Automation',
    serviceType: 'Enterprise FDE AI consulting and forward-deployed workflow automation',
    provider: { '@id': ORG_ID },
    areaServed: 'Worldwide',
    availableLanguage: ['English', 'Chinese'],
    audience: {
      '@type': 'BusinessAudience',
      audienceType: zh
        ? '外贸企业、跨境电商卖家、代运营团队，以及制造与工贸企业'
        : 'Export companies, cross-border e-commerce sellers, agency operations teams, and manufacturing and industrial-trade companies',
    },
    description: t(locale).meta.homeDesc,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: zh ? 'JumpFDE 合作方式与核心工作流目录' : 'JumpFDE Engagement Models & Core Workflow Catalog',
      itemListElement: [
        ...engagementOffers,
        ...[
          ['/services/manufacturing-trade/', zh ? '制造与工贸企业 AI 数字化员工' : 'AI digital employees for manufacturing and industrial trade', zh ? '面向工厂与工贸企业，从 1 条最痛流程开始，用脱敏真实样本验证后按业务域扩展。' : 'For factories and industrial-trade companies: start with the 1 most painful workflow, validate on redacted real samples, then extend by domain.'],
          ['/services/digital-employees/', zh ? 'AI 数字化员工（10 大业务域）' : 'AI digital employees (10 business domains)', zh ? '报价审图、采购协同、仓储库存、订单跟单、工程资料与绘图辅助、商务与多语客服、制造与电商协同、海外独立站 SEO/GEO、出口单证与合规、内部管理协作。' : 'Quoting and drawing review, procurement, warehousing, order tracking, engineering documents, multilingual support, manufacturing and e-commerce coordination, SEO/GEO, export documents, and internal collaboration.'],
          ['/services/quoting-drawing-review/', zh ? '报价与审图' : 'Quoting and drawing review', zh ? '从询价和图纸提取规格，按企业规则计算并生成报价草稿，超常规项标红转人工。' : 'Extract specs from RFQs and drawings, calculate by company rules and draft quotes, flagging unusual items for review.'],
          ['/services/procurement-warehousing/', zh ? '采购与仓储协同' : 'Procurement and warehousing coordination', zh ? '汇总缺料、整理供应商回价、记录库存流水，差异交采购与仓管确认。' : 'Summarize shortages, collate supplier quotes and log stock movements, with differences confirmed by staff.'],
          ['/services/order-tracking-export-docs/', zh ? '跟单与出口单证' : 'Order tracking and export documents', zh ? '跟踪订单节点、起草进度回复，并核对发票、装箱单与报关资料。' : 'Track order milestones, draft progress replies and cross-check invoices, packing lists and customs data.'],
        ].map(([path, name, description]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name, description, url: absoluteUrl(localePath(locale, path)), provider: { '@id': ORG_ID } },
        })),
        ...workflows.map((w) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: w.data.title,
            description: w.data.summary,
            url: absoluteUrl(localePath(locale, `/workflows/${w.data.slug}/`)),
          },
        })),
      ],
    },
  };
}

export function faqPage(locale: Locale) {
  return {
    '@type': 'FAQPage',
    '@id': absoluteUrl(localePath(locale, '/')) + '#faq',
    inLanguage: locale === 'zh' ? 'zh-Hans' : 'en',
    mainEntity: t(locale).faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export async function homeGraph(locale: Locale) {
  const url = absoluteUrl(localePath(locale, '/'));
  const webPage = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: stripSiteSuffix(t(locale).meta.homeTitle),
    description: t(locale).meta.homeDesc,
    inLanguage: lang(locale),
    datePublished: SITE_UPDATED,
    dateModified: SITE_UPDATED,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: pageImage,
    speakable,
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [organization(), person(), website(locale), webPage, await service(locale), faqPage(locale), howToNode(locale, localePath(locale, '/'), locale === 'zh'
      ? { name: '如何与 JumpFDE 启动 AI 工作流试点', description: '四个步骤：3–5 天流程诊断，1–2 周真样本 Demo，3–6 周轻装上线与验收，跑顺后按业务域扩展。', steps: [
          { title: '流程诊断 · 3–5 天', body: '和一线团队一起看真实单据、表格与系统，选出最痛的 1 条流程。' },
          { title: '真样本 Demo · 1–2 周', body: '用你发来的两张脱敏单据或表格跑一遍 Demo，逐项对数。' },
          { title: '轻装上线与验收 · 3–6 周', body: '接入现有系统，并行试跑，按基线验收并交接。' },
          { title: '跑顺后按域扩展', body: '第一条流程稳定后，按业务域扩展到下一个场景。' },
        ]}
      : { name: 'How to start an AI workflow pilot with JumpFDE', description: 'Four steps: 3–5 days of process diagnosis, 1–2 weeks for a real-sample demo, 3–6 weeks for light go-live and acceptance, then extension by business domain.', steps: [
          { title: 'Process diagnosis · 3–5 days', body: 'Review real documents, sheets and systems with the team and pick the 1 most painful workflow.' },
          { title: 'Real-sample demo · 1–2 weeks', body: 'Run a demo on the 2 redacted documents or spreadsheets you send and check results item by item.' },
          { title: 'Light go-live and acceptance · 3–6 weeks', body: 'Connect existing systems, run in parallel, accept against the baseline and hand over.' },
          { title: 'Extend by domain once stable', body: 'After the first workflow is stable, extend to the next business domain.' },
        ] })],
  };
}

export function workflowGraph(
  locale: Locale,
  w: { slug: string; title: string; summary: string; category: string; integrations: string[] },
) {
  const zh = locale === 'zh';
  const url = absoluteUrl(localePath(locale, `/workflows/${w.slug}/`));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: stripSiteSuffix(w.title),
        description: w.summary,
        inLanguage: lang(locale),
        datePublished: SITE_UPDATED,
        dateModified: SITE_UPDATED,
        isPartOf: { '@id': SITE_ID },
        about: { '@id': ORG_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: pageImage,
        mainEntity: { '@id': `${url}#workflow` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': url + '#workflow',
        name: w.title,
        description: w.summary,
        url,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: zh ? 'zh-Hans' : 'en',
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        featureList: w.integrations,
        isAccessibleForFree: true,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: zh ? '首页' : 'Home', item: absoluteUrl(localePath(locale, '/')) },
          {
            '@type': 'ListItem',
            position: 2,
            name: zh ? '工作流' : 'Workflows',
            item: absoluteUrl(localePath(locale, '/workflows/')),
          },
          { '@type': 'ListItem', position: 3, name: w.title, item: url },
        ],
      },
      organization(),
      person(),
      website(locale),
    ],
  };
}

export function catalogGraph(locale: Locale, items: { slug: string; title: string }[]) {
  const zh = locale === 'zh';
  const url = absoluteUrl(localePath(locale, '/workflows/'));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      person(),
      website(locale),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: stripSiteSuffix(t(locale).meta.catalogTitle),
        datePublished: SITE_UPDATED,
        dateModified: SITE_UPDATED,
        primaryImageOfPage: pageImage,
        description: t(locale).meta.catalogDesc,
        inLanguage: zh ? 'zh-Hans' : 'en',
        isPartOf: { '@id': SITE_ID },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((w, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: w.title,
            url: absoluteUrl(localePath(locale, `/workflows/${w.slug}/`)),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: zh ? '首页' : 'Home', item: absoluteUrl(localePath(locale, '/')) },
          { '@type': 'ListItem', position: 2, name: zh ? '工作流' : 'Workflows', item: url },
        ],
      },
    ],
  };
}

export interface Crumb {
  name: string;
  url: string;
}

export function breadcrumbList(crumbs: Crumb[], pageUrl?: string) {
  return {
    '@type': 'BreadcrumbList',
    ...(pageUrl ? { '@id': `${absoluteUrl(pageUrl)}#breadcrumb` } : {}),
    itemListElement: crumbs.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: stripSiteSuffix(c.name),
      item: absoluteUrl(c.url),
    })),
  };
}

export function howToNode(locale: Locale, url: string, howto: { name: string; description: string; steps: { title: string; body: string }[] }) {
  return {
    '@type': 'HowTo',
    '@id': `${absoluteUrl(url)}#howto`,
    name: howto.name,
    description: howto.description,
    inLanguage: lang(locale),
    step: howto.steps.map((st, i) => ({ '@type': 'HowToStep', position: i + 1, name: st.title, text: st.body })),
  };
}

export function subpageGraph(opts: {
  locale: Locale;
  url: string;
  name: string;
  description: string;
  crumbs: Crumb[];
  pageType?: 'WebPage' | 'CollectionPage';
  service?: { name: string; serviceType: string; description: string; audience?: string };
  article?: { headline: string; description: string; datePublished: string; dateModified?: string; keywords?: string[] };
  faqs?: Array<{ q: string; a: string }>;
  itemList?: Array<{ name: string; url: string }>;
  howto?: { name: string; description: string; steps: { title: string; body: string }[] };
}) {
  const graph: Record<string, unknown>[] = [
    organization(),
    person(),
    website(opts.locale),
    breadcrumbList(opts.crumbs, opts.url),
    {
      '@type': opts.pageType ?? 'WebPage',
      '@id': `${absoluteUrl(opts.url)}#webpage`,
      url: absoluteUrl(opts.url),
      name: stripSiteSuffix(opts.name),
      description: opts.description,
      inLanguage: lang(opts.locale),
      datePublished: opts.article?.datePublished ?? SITE_UPDATED,
      dateModified: opts.article?.dateModified ?? opts.article?.datePublished ?? SITE_UPDATED,
      isPartOf: { '@id': SITE_ID },
      about: { '@id': ORG_ID },
      breadcrumb: { '@id': `${absoluteUrl(opts.url)}#breadcrumb` },
      primaryImageOfPage: pageImage,
      speakable,
    },
  ];

  if (opts.service) {
    graph.push({
      '@type': 'Service',
      '@id': `${absoluteUrl(opts.url)}#service`,
      name: stripSiteSuffix(opts.service.name),
      serviceType: opts.service.serviceType,
      description: opts.service.description,
      provider: { '@id': ORG_ID },
      url: absoluteUrl(opts.url),
      areaServed: 'Worldwide',
      ...(opts.service.audience
        ? { audience: { '@type': 'BusinessAudience', audienceType: opts.service.audience } }
        : {}),
    });
  }

  if (opts.article) {
    graph.push({
      '@type': 'Article',
      '@id': `${absoluteUrl(opts.url)}#article`,
      headline: opts.article.headline,
      description: opts.article.description,
      datePublished: opts.article.datePublished,
      dateModified: opts.article.dateModified ?? opts.article.datePublished,
      inLanguage: opts.locale === 'zh' ? 'zh-Hans' : 'en',
      author: { '@id': PERSON_ID },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: { '@id': `${absoluteUrl(opts.url)}#webpage` },
      image: OG_IMAGE,
      ...(opts.article.keywords?.length ? { keywords: opts.article.keywords.join(', ') } : {}),
    });
  }

  if (opts.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${absoluteUrl(opts.url)}#faq`,
      mainEntity: opts.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  if (opts.howto) graph.push(howToNode(opts.locale, opts.url, opts.howto));

  if (opts.itemList?.length) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${absoluteUrl(opts.url)}#itemlist`,
      itemListElement: opts.itemList.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: absoluteUrl(item.url),
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
