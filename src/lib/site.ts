export const SITE_URL = 'https://jumpfde.dev';
export const BRAND = 'JumpFDE';

export const CONTACT = {
  email: 'zhangjun4061@gmail.com',
  mailto: 'mailto:zhangjun4061@gmail.com',
  github: 'https://github.com/jump5753',
  x: 'https://x.com/zhangjun5753',
} as const;

export type Locale = 'en' | 'zh';

/** Strip the /zh prefix and return the locale-neutral path (always starts and ends with "/"). */
export function neutralPath(pathname: string): string {
  let p = pathname.replace(/^\/zh(?=\/|$)/, '');
  if (!p.startsWith('/')) p = '/' + p;
  if (!p.endsWith('/')) p += '/';
  return p;
}

export function localePath(locale: Locale, path: string): string {
  const p = neutralPath(path);
  return locale === 'zh' ? (p === '/' ? '/zh/' : '/zh' + p) : p;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export const CATEGORY_LABELS: Record<Locale, Record<string, string>> = {
  en: { sales: 'Sales & inquiries', catalog: 'Catalog & listings', growth: 'SEO & GEO growth' },
  zh: { sales: '销售与询盘', catalog: '商品与上新', growth: 'SEO 与 GEO 增长' },
};

export const STATUS_LABELS: Record<Locale, Record<string, string>> = {
  en: { blueprint: 'Starter blueprint', live: 'Live', 'coming-soon': 'Coming soon' },
  zh: { blueprint: '示范蓝图', live: '已上线', 'coming-soon': '即将上线' },
};

export const REVIEW_MODE_LABELS: Record<Locale, Record<string, string>> = {
  en: { every: 'Review every item', sample: 'Sampling', exception: 'Exception queue only' },
  zh: { every: '逐条复核', sample: '抽检', exception: '仅异常队列' },
};
