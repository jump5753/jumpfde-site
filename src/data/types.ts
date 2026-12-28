import type { Locale } from '../lib/site';

/** Bilingual string. */
export type L = { en: string; zh: string };
export const pick = (locale: Locale, v: L): string => v[locale];

export interface Card { kicker?: L; title: L; body: L; href?: string; footer?: L }
export interface Step { title: L; body: L }
export interface QA { q: L; a: L }
export interface Rel { title: L; desc: L; href: string }
export interface Metric { value: L; label: L }

export type Block =
  | { type: 'prose'; eyebrow?: L; title: L; lead?: L; paragraphs: L[]; callout?: L }
  | { type: 'cards'; eyebrow?: L; title: L; lead?: L; cols?: 2 | 3 | 4; items: Card[]; id?: string }
  | { type: 'steps'; eyebrow?: L; title: L; lead?: L; items: Step[] }
  | { type: 'checklist'; eyebrow?: L; title: L; lead?: L; items: L[]; side?: { title: L; body: L } }
  | { type: 'table'; eyebrow?: L; title: L; lead?: L; head: L[]; rows: L[][]; highlight?: number; note?: L; id?: string }
  | { type: 'diagram'; eyebrow?: L; title: L; lead?: L; src: L; alt: L; caption: L; width: number; height: number }
  | { type: 'metrics'; eyebrow?: L; title: L; items: Metric[]; note?: L; id?: string };

export interface CrumbDef { name: L; path: string }

export interface PageDef {
  path: string; // locale-neutral, e.g. /services/foreign-trade/
  kind: 'hub' | 'service' | 'case' | 'article' | 'resource' | 'compare' | 'capability';
  metaTitle: L;
  metaDesc: L;
  eyebrow: L;
  title: L;
  lead: L;
  chips?: L[];
  crumbs: CrumbDef[];
  blocks: Block[];
  faqs?: QA[];
  related?: Rel[];
  service?: { name: L; serviceType: L; audience?: L };
  article?: { datePublished: string; keywords: L[] };
  benchmark?: boolean;
  howto?: { name: L; description: L; steps: Step[] };
}
