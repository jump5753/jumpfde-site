import { getCollection } from 'astro:content';
import { SITE_URL, BRAND, CONTACT, absoluteUrl, localePath, type Locale } from './site';
import { t } from './i18n';

const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#founder`;
const SITE_ID = `${SITE_URL}/#website`;

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND,
    url: SITE_URL + '/',
    logo: absoluteUrl('/favicon.svg'),
    email: CONTACT.email,
    description:
      'Independent forward-deployed engineering (FDE) practice for AI workflow automation and custom delivery for export, cross-border commerce, and operations teams.',
    founder: { '@id': PERSON_ID },
    sameAs: [CONTACT.github, CONTACT.x],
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
    jobTitle: 'Independent Forward-Deployed Engineer',
    url: SITE_URL + '/',
    email: CONTACT.email,
    worksFor: { '@id': ORG_ID },
    sameAs: [CONTACT.github, CONTACT.x],
    knowsAbout: [
      'Forward-deployed engineering',
      'AI workflow automation',
      'Human-in-the-loop review',
      'CRM automation',
      'Cross-border e-commerce operations',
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
  const workflows = (await getCollection('workflows', (e) => e.data.locale === locale)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/#service`,
    name: locale === 'zh' ? 'JumpFDE AI 工作流自动化与定制交付' : 'JumpFDE AI Workflow Automation & Custom Delivery',
    serviceType: 'Forward-deployed AI workflow engineering',
    provider: { '@id': ORG_ID },
    areaServed: 'Worldwide',
    availableLanguage: ['English', 'Chinese'],
    audience: {
      '@type': 'BusinessAudience',
      audienceType: locale === 'zh' ? '外贸、跨境电商与运营团队' : 'Export, cross-border commerce, and operations teams',
    },
    description: t(locale).meta.homeDesc,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t(locale).catalog.title,
      itemListElement: workflows.map((w) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: w.data.title,
          description: w.data.summary,
          url: absoluteUrl(localePath(locale, `/workflows/${w.data.slug}/`)),
        },
      })),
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
  return {
    '@context': 'https://schema.org',
    '@graph': [organization(), person(), website(locale), await service(locale), faqPage(locale)],
  };
}

export function workflowGraph(
  locale: Locale,
  w: { slug: string; title: string; summary: string; category: string; integrations: string[] },
) {
  const url = absoluteUrl(localePath(locale, `/workflows/${w.slug}/`));
  const zh = locale === 'zh';
  return {
    '@context': 'https://schema.org',
    '@graph': [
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
    ],
  };
}

export function catalogGraph(locale: Locale, items: { slug: string; title: string }[]) {
  const zh = locale === 'zh';
  const url = absoluteUrl(localePath(locale, '/workflows/'));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': url,
        name: t(locale).meta.catalogTitle,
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
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: zh ? '首页' : 'Home', item: absoluteUrl(localePath(locale, '/')) },
          { '@type': 'ListItem', position: 2, name: zh ? '工作流' : 'Workflows', item: url },
        ],
      },
    ],
  };
}
