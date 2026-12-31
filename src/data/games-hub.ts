// Single source of truth for the bilingual games hub (/games/ and /zh/games/):
// visible copy, the 4-game list, JSON-LD and the llms.txt section read from here.
// URLs come from each game's own data file so the hub cannot drift from them.
import { SITE_URL, type Locale } from '../lib/site';
import { APP_STORE_URL as ATELIER_STORE, POSTER_MENU, atelierPath } from './atelier-match';
import { APP_STORE_URL as SUDOKU_STORE, sudokuPath } from './meet-sudoku';
import { APP_STORE_URL as INN_STORE, SHOT as INN_SHOT, innPath, shotSrc as innShot } from './sleepless-inn';
import {
  APP_STORE_URL as SNAKE_STORE, ENGLISH_NAME, OFFICIAL_NAME, SHOT as SNAKE_SHOT, shotSrc as snakeShot, snakePath,
} from './pixel-snake';

export const HUB_UPDATED = '2026-12-31';
export const OG_IMAGE = '/media/games/og-games-hub.jpg';

export const gamesHubPath = (locale: Locale) => (locale === 'zh' ? '/zh/games/' : '/games/');

interface GameText { name: string; altName: string; pitch: string; pills: string[]; alt: string }
interface Game {
  id: string;
  store: string;
  path: (locale: Locale) => string;
  image: (locale: Locale) => string;
  width: number;
  height: number;
  os: string;
  text: Record<Locale, GameText>;
}

export const games: Game[] = [
  {
    id: 'atelier-match',
    store: ATELIER_STORE,
    path: atelierPath,
    image: () => POSTER_MENU,
    width: 720,
    height: 1558,
    os: 'iOS',
    text: {
      en: {
        name: 'Atelier Match: Wardrobe',
        altName: '绮妆衣橱',
        pitch: 'A watercolor fashion match-3 with 81 levels and 54 wardrobe pieces to collect and style.',
        pills: ['Offline', 'No Ads', 'No In-App Purchases', '4+'],
        alt: 'Atelier Match: Wardrobe main menu on iPhone',
      },
      zh: {
        name: '绮妆衣橱',
        altName: 'Atelier Match: Wardrobe',
        pitch: '水彩风时尚三消，共 81 关，收集 54 件衣橱单品，自己搭配平铺穿搭。',
        pills: ['离线可玩', '无广告', '无内购', '4+'],
        alt: '《绮妆衣橱》iPhone 主菜单画面',
      },
    },
  },
  {
    id: 'meet-sudoku',
    store: SUDOKU_STORE,
    path: sudokuPath,
    image: () => '/media/meet-sudoku/meet-sudoku-home.jpg',
    width: 900,
    height: 1955,
    os: 'iOS, iPadOS',
    text: {
      en: {
        name: 'Meet Sudoku Puzzle',
        altName: '遇见数独',
        pitch: 'A quiet sudoku with four difficulties, pencil notes and hints that explain where to look first.',
        pills: ['Offline', 'No Ads', 'iPhone & iPad', '4+'],
        alt: 'Meet Sudoku home screen with Continue last game and four difficulty levels',
      },
      zh: {
        name: '遇见数独',
        altName: 'Meet Sudoku Puzzle',
        pitch: '安静的数独游戏，四档难度，可以记笔记，提示会先告诉你该看哪里。',
        pills: ['离线可玩', '无广告', 'iPhone 与 iPad', '4+'],
        alt: '《遇见数独》首页，显示继续上次游戏和四种难度（英文界面）',
      },
    },
  },
  {
    id: 'sleepless-inn',
    store: INN_STORE,
    path: innPath,
    image: (locale) => innShot(locale, 'cat-nap'),
    ...INN_SHOT,
    os: 'iOS',
    text: {
      en: {
        name: 'The Sleepless Inn',
        altName: '失眠旅馆',
        pitch: 'A cozy 3D bedtime game in a snowy inn, with rain and snow sounds that continue on the lock screen.',
        pills: ['Offline Solo Play', 'No Ads', 'No Tracking', '13+'],
        alt: 'The Sleepless Inn: lying under a wool blanket with the cat resting on top',
      },
      zh: {
        name: '失眠旅馆',
        altName: 'The Sleepless Inn',
        pitch: '雪夜旅馆里的 3D 睡前治愈系小游戏，锁屏后雨声和风雪声还会接着响。',
        pills: ['单人离线可玩', '无广告', '不做跟踪', '13+'],
        alt: '《失眠旅馆》：盖着羊毛毯躺下，猫趴在身上',
      },
    },
  },
  {
    id: 'pixel-snake',
    store: SNAKE_STORE,
    path: snakePath,
    image: () => snakeShot('home'),
    ...SNAKE_SHOT,
    os: 'iOS',
    text: {
      en: {
        name: ENGLISH_NAME,
        altName: OFFICIAL_NAME,
        pitch: 'Classic snake with swipe controls and a high score saved on your iPhone. The in-game text is in Simplified Chinese.',
        pills: ['No Login to Play', '3 Speeds', 'iPhone', '4+'],
        alt: 'Retro Pixel Snake home screen on iPhone, with Chinese interface text',
      },
      zh: {
        name: OFFICIAL_NAME,
        altName: ENGLISH_NAME,
        pitch: '滑动操控的经典贪吃蛇，慢、中、快三档速度，最高分保存在本机。',
        pills: ['不登录也能玩', '三档速度', 'iPhone', '4+'],
        alt: '《像素贪吃蛇：经典街机》iPhone 首页画面',
      },
    },
  },
];

interface Copy {
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  ogImageAlt: string;
  skip: string;
  navLabel: string;
  back: string;
  switchText: string;
  switchLabel: string;
  h1: string;
  intro: string;
  listTitle: string;
  pillsLabel: string;
  details: string;
  store: string;
  storeLabel: (name: string) => string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  breadcrumb: string;
  updated: string;
}

export const hubCopy: Record<Locale, Copy> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    // No "No Ads" here: that claim is not verified for the snake game.
    title: 'Indie iOS Games by junbaby | Match-3, Sudoku, Cozy, Snake',
    description: 'Four small iPhone games from one independent developer: an offline fashion match-3, an ad-free sudoku, a cozy bedtime game and a classic pixel snake.',
    ogImageAlt: 'Four indie iOS games by junbaby',
    skip: 'Skip to content',
    navLabel: 'Page navigation',
    back: 'JumpFDE',
    switchText: '中文',
    switchLabel: '切换到中文页面',
    h1: 'Indie iOS games by junbaby',
    intro: 'These are 4 indie iOS games made by independent developer junbaby (Qing Ke): a fashion match-3, a sudoku, a cozy bedtime game and a classic snake. All four are free to download and need iOS 17 or later.',
    listTitle: 'The four games',
    pillsLabel: 'Key facts',
    details: 'View details',
    store: 'App Store',
    storeLabel: (name) => `App Store: ${name}`,
    faqTitle: 'Common questions',
    faq: [
      { q: 'Which of these games work offline?', a: 'Atelier Match: Wardrobe and Meet Sudoku Puzzle are fully offline. The Sleepless Inn works offline when you play solo, with no sign-in. Retro Pixel Snake can be played without logging in, but its App Store listing does not say whether it works without a connection.' },
      { q: 'Which games have no ads?', a: 'Atelier Match: Wardrobe, Meet Sudoku Puzzle and The Sleepless Inn have no ads. The App Store listing for Retro Pixel Snake does not say either way, so we make no claim about it here.' },
      { q: 'Are the games free?', a: 'All four are free to download. Atelier Match has no in-app purchases. Meet Sudoku includes Easy and Medium for free; a one-time Full Version purchase (US$0.99 on the US App Store) unlocks Hard, Expert and unlimited hints.' },
      { q: 'Which devices and ages are they for?', a: 'All four need iOS 17 or later, and Meet Sudoku also supports iPad with iPadOS 17. The Sleepless Inn is rated 13+ on the App Store. The other three are rated 4+.' },
    ],
    breadcrumb: 'Games',
    updated: 'Updated',
  },
  zh: {
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    title: '独立 iOS 游戏合集｜junbaby 的 4 款 iPhone 小游戏',
    description: '独立开发者 junbaby（Qing Ke）的 4 款 iOS 游戏：离线时尚三消《绮妆衣橱》、无广告数独《遇见数独》、睡前治愈系《失眠旅馆》和经典街机《像素贪吃蛇》，均可在 App Store 免费下载。',
    ogImageAlt: 'junbaby 的 4 款独立 iOS 游戏',
    skip: '跳到正文',
    navLabel: '页面导航',
    back: 'JumpFDE',
    switchText: 'EN',
    switchLabel: 'Switch to the English page',
    h1: 'junbaby 的独立 iOS 游戏',
    intro: '这里是独立开发者 junbaby（Qing Ke）制作的 4 款独立 iOS 游戏：一款时尚三消、一款数独、一款睡前治愈系小游戏和一款经典贪吃蛇。四款都可以免费下载，需要 iOS 17 或更高版本。',
    listTitle: '四款游戏',
    pillsLabel: '主要特点',
    details: '查看详情',
    store: 'App Store',
    storeLabel: (name) => `App Store：${name}`,
    faqTitle: '常见问题',
    faq: [
      { q: '哪些游戏可以离线玩？', a: '《绮妆衣橱》和《遇见数独》完全离线可玩。《失眠旅馆》一个人玩时不用登录，没网也能玩。《像素贪吃蛇：经典街机》不登录也能玩，但 App Store 页面没有说明断网时能否使用。' },
      { q: '哪些游戏没有广告？', a: '《绮妆衣橱》《遇见数独》和《失眠旅馆》没有广告。《像素贪吃蛇：经典街机》的 App Store 页面没有说明这一点，所以这里不作承诺。' },
      { q: '这些游戏免费吗？', a: '四款都可以免费下载。《绮妆衣橱》没有内购。《遇见数独》的简单和中等难度免费，一次买断完整版（美区 App Store 售价 0.99 美元）可解锁困难、专家和无限提示。' },
      { q: '支持哪些设备，适合多大年龄？', a: '四款都需要 iOS 17 或更高版本，《遇见数独》还支持 iPadOS 17 的 iPad。《失眠旅馆》在 App Store 的年龄分级是 13+，其他三款是 4+。' },
    ],
    breadcrumb: '游戏',
    updated: '更新于',
  },
};

export function gamesHubJsonLd(locale: Locale) {
  const c = hubCopy[locale];
  const url = SITE_URL + gamesHubPath(locale);
  const developer = { '@type': 'Person', '@id': `${url}#developer`, name: 'junbaby', alternateName: 'Qing Ke' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: c.h1,
        headline: c.title,
        description: c.description,
        inLanguage: c.htmlLang,
        dateModified: HUB_UPDATED,
        primaryImageOfPage: { '@type': 'ImageObject', url: SITE_URL + OG_IMAGE, width: 1200, height: 630 },
        author: developer,
        breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: { '@id': `${url}#games` },
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#games`,
        name: c.h1,
        numberOfItems: games.length,
        itemListOrder: 'https://schema.org/ItemListUnordered',
        itemListElement: games.map((g, i) => {
          const landing = SITE_URL + g.path(locale);
          const text = g.text[locale];
          return {
            '@type': 'ListItem',
            position: i + 1,
            url: landing,
            name: text.name,
            item: {
              '@type': ['MobileApplication', 'VideoGame'],
              // Atelier Match uses its English URL as the app @id in both locales.
              '@id': `${g.id === 'atelier-match' ? SITE_URL + g.path('en') : landing}#app`,
              name: text.name,
              alternateName: text.altName,
              description: text.pitch,
              url: landing,
              installUrl: g.store,
              image: SITE_URL + g.image(locale),
              applicationCategory: 'GameApplication',
              operatingSystem: g.os,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: g.store },
              author: { '@id': developer['@id'] },
            },
          };
        }),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'JumpFDE', item: SITE_URL + (locale === 'zh' ? '/zh/' : '/') },
          { '@type': 'ListItem', position: 2, name: c.breadcrumb, item: url },
        ],
      },
    ],
  };
}

/** Section for /llms.txt. */
export function gamesHubLlmsSection(): string[] {
  const { en, zh } = hubCopy;
  return [
    '## All 4 indie iOS games by junbaby / junbaby 的 4 款独立 iOS 游戏', '',
    `- [${en.title}](${SITE_URL}${gamesHubPath('en')}): ${en.intro}`,
    `- [${zh.title}](${SITE_URL}${gamesHubPath('zh')}): ${zh.intro}`,
    ...games.map((g) => `- ${g.text.en.name} / ${g.text.zh.name}: ${SITE_URL}${g.path('en')} | ${SITE_URL}${g.path('zh')} | ${g.store}`),
    '',
  ];
}
