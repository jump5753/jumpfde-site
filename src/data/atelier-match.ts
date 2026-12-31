// Single source of truth for the Atelier Match landing pages (EN + ZH):
// visible copy, FAQ, JSON-LD and the llms.txt section all read from here.
import { SITE_URL, type Locale } from '../lib/site';

export const ATELIER_UPDATED = '2026-12-31';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6850615937';
const SUPPORT_SITE = 'https://jump5753.github.io/atelier-match-wardrobe/';
export const PRIVACY_URL = `${SUPPORT_SITE}#privacy`;
export const SUPPORT_URL = `${SUPPORT_SITE}#support`;

const MEDIA = '/media/atelier-match';
export const VIDEO_SRC = `${MEDIA}/atelier-match-demo-web.mp4`;
export const POSTER_MENU = `${MEDIA}/atelier-match-poster-menu.jpg`;
export const POSTER_GAMEPLAY = `${MEDIA}/atelier-match-poster-gameplay.jpg`;
export const OG_IMAGE = `${MEDIA}/og-atelier-match.jpg`;

export const atelierPath = (locale: Locale) => (locale === 'zh' ? '/zh/fashion-match-3/' : '/fashion-match-3/');

export type AnswerPart = string | { text: string; href: string };
interface Item { title: string; body: string }
interface Copy {
  htmlLang: string;
  ogLocale: string;
  brand: string;
  altName: string | string[];
  title: string;
  description: string;
  keywords: string[];
  genre: string[];
  skip: string;
  back: string;
  backLabel: string;
  switchText: string;
  switchLabel: string;
  eyebrow: string;
  h1Phrase: string;
  subtitle: string;
  summary: string;
  /** JSON-LD app description; falls back to summary. */
  schemaDescription?: string;
  ctaStore: string;
  ctaWatch: string;
  pills: string[];
  pillsLabel: string;
  video: {
    label: string; name: string; description: string; caption: string;
    sound: string; muted: string; group: string; blocked: string; fallback: string;
  };
  highlights: { title: string; items: (Item & { figure: string })[] };
  promise: { eyebrow: string; title: string; lead: string; items: Item[] };
  screens: { title: string; lead: string; items: { src: string; caption: string; alt: string }[] };
  faqTitle: string;
  faq: { q: string; a: AnswerPart[] }[];
  final: { title: string; body: string };
  support: string;
  privacy: string;
  footerNav: string;
}

export const atelierCopy: Record<Locale, Copy> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    brand: 'Atelier Match: Wardrobe',
    altName: ['绮妆衣橱', 'Atelier Match', 'Atelier Wardrobe', 'Atelier Match Wardrobe'],
    title: 'Atelier Match: Wardrobe | Cozy Fashion Match 3, Offline & No Ads',
    description:
      'Fashion match 3 in a cozy offline iPhone puzzle game: 81 levels, 54 watercolor wardrobe pieces and flatlay styling. No ads, in-app purchases or energy timers.',
    keywords: [
      'Atelier Match: Wardrobe',
      'offline match-3 game iOS no ads',
      'ad-free match-3 game no in-app purchases',
      'cozy offline iPhone puzzle game',
      'match-3 game without energy timer',
      'cozy fashion match-3 game',
      'watercolor puzzle game iOS',
      'wardrobe collection game',
      'flatlay fashion styling game',
      'fashion match 3',
      'no wifi puzzle game',
      'airplane mode game',
      'offline puzzle game',
      'offline match 3',
      'no ads match 3',
      'relaxing match 3',
      'cozy match 3',
      'cozy puzzle game',
      'watercolor puzzle',
      'wardrobe puzzle',
      'atelier match',
      'atelier wardrobe',
      'atelier match wardrobe',
    ],
    genre: ['Match-3', 'Puzzle', 'Casual'],
    skip: 'Skip to content',
    back: 'JumpFDE',
    backLabel: 'Back to JumpFDE home',
    switchText: '中文',
    switchLabel: '切换到中文页面',
    eyebrow: 'iOS · 4+ · Offline Single-Player',
    h1Phrase: 'A cozy fashion match 3 game for iOS',
    subtitle:
      'Relaxing match 3 with watercolor flatlay fashion & a wardrobe collection — calm, ad-free, and yours to play offline.',
    summary:
      'Atelier Match: Wardrobe is a free fashion match 3 game for iOS, rated 4+ and made for pure offline single-player play, with 81 levels across 9 chapters, 54 watercolor wardrobe pieces, a flatlay styling board and daily challenges.',
    schemaDescription:
      'Atelier Match: Wardrobe is a cozy fashion match 3 game for iOS and a free offline puzzle game with no ads, no in-app purchases and no energy timers. Play 81 levels across 9 chapters, collect 54 watercolor wardrobe pieces and style them on a flatlay board, even in airplane mode.',
    ctaStore: 'Download on the App Store',
    ctaWatch: 'Watch Gameplay',
    pills: ['Zero Ads', 'No IAP', 'No Stamina Timers', 'Pure Offline'],
    pillsLabel: 'What you can count on',
    video: {
      label: 'Atelier Match: Wardrobe gameplay video',
      name: 'Atelier Match: Wardrobe — iOS gameplay',
      description:
        'Real iOS gameplay footage of Atelier Match: Wardrobe, a watercolor fashion match-3 game, with its original piano soundtrack and match sound effects.',
      caption: 'Real iOS gameplay footage with original piano soundtrack & SFX',
      sound: 'Play with Sound',
      muted: 'Muted Preview',
      group: 'Video playback mode',
      blocked: 'Your browser held playback. Use the play button on the video to start.',
      fallback: 'Open the gameplay video',
    },
    highlights: {
      title: 'Cozy match 3 meets wardrobe puzzle',
      items: [
        { figure: '81', title: '81 Handcrafted Levels', body: '9 themed chapters on a 7×7 board, with special combos to discover.' },
        { figure: '54', title: '54 Wardrobe Pieces', body: 'Collectible watercolor fashion & beauty items in 9 themed collections.' },
        { figure: '6', title: 'Flatlay Styling Board', body: 'Arrange & style your unlocked pieces in 6 slots, and save up to 3 named looks.' },
        { figure: '1', title: 'Daily Challenges', body: 'Fresh cozy runs every day in Daily Runway, which opens after you clear Level 9.' },
      ],
    },
    promise: {
      eyebrow: 'Pure Cozy Promise',
      title: 'No Ads Match 3, Zero Distractions',
      lead: 'An ad-free match-3 game with no in-app purchases, made to be picked up and put down whenever you like.',
      items: [
        { title: 'Play anywhere, pure offline', body: 'A single-player offline puzzle game for flights, commutes and quiet evenings. No account and no connection needed to play. Your progress stays on your device.' },
        { title: 'Zero ads', body: 'No banners, no pop-ups, no videos to sit through.' },
        { title: 'No in-app purchases', body: 'The game is free, and there is nothing to buy inside it.' },
        { title: 'No stamina countdowns', body: 'Play one level or ten. Nothing runs out, and missing a daily puzzle costs you nothing.' },
        { title: 'Ages 4+', body: 'Rated 4+ on the App Store, with no personal data collected.' },
      ],
    },
    screens: {
      title: 'Inside the watercolor atelier',
      lead: 'A watercolor puzzle game for iOS, shown exactly as it looks on screen.',
      items: [
        { src: POSTER_MENU, caption: 'Watercolor Vanity Home', alt: 'Atelier Match: Wardrobe home screen with a watercolor vanity theme' },
        { src: POSTER_GAMEPLAY, caption: 'Match-3 Chain Combos', alt: 'Atelier Match: Wardrobe match-3 board during a level' },
      ],
    },
    faqTitle: 'Questions, answered',
    faq: [
      {
        q: 'Is Atelier Match: Wardrobe an offline match-3 game for iOS with no ads?',
        a: ['Yes. Atelier Match: Wardrobe is a pure offline match 3 game for one player, with zero ads. It requires iOS 17.0 or later, is rated 4+, and needs no account or internet connection to play.'],
      },
      {
        q: 'Does the game have in-app purchases or energy timers?',
        a: ['No. Atelier Match: Wardrobe is free, with no in-app purchases and no stamina or energy timers. You can play as many levels in a row as you like.'],
      },
      {
        q: 'What can I play and collect?',
        a: ['The game has 81 levels across 9 chapters and 54 watercolor wardrobe pieces in 9 themed collections. A flatlay styling board with 6 slots lets you arrange unlocked pieces and save up to 3 named looks. Daily challenges unlock after Level 9, with one replayable puzzle each day and no penalty for missing a day.'],
      },
      {
        q: 'Where is my progress stored?',
        a: ['Level progress, stars, wardrobe pieces, saved looks, daily challenges and settings are stored only on your device. Deleting the app deletes that progress, and it cannot be restored online.'],
      },
      {
        q: 'Can I play in airplane mode or without Wi-Fi?',
        a: ['Yes. Once installed, Atelier Match: Wardrobe works as an airplane mode game and a no wifi puzzle game: levels, wardrobe pieces and styling are all playable without a connection.'],
      },
      {
        q: 'Is it a relaxing match 3 game?',
        a: ['Yes. It is a cozy puzzle game with watercolor art and an original piano soundtrack. There are no ads, no energy timers and no penalty for missing a daily challenge, so you can stop and return whenever you like.'],
      },
      {
        q: 'Is this the game called Atelier Match or Atelier Wardrobe?',
        a: ['Yes. The full name is Atelier Match: Wardrobe, so you may see it shortened to Atelier Match, Atelier Wardrobe or Atelier Match Wardrobe. Its Chinese name is 绮妆衣橱.'],
      },
      {
        q: 'Where can I find support and the privacy policy?',
        a: [
          'Visit the ',
          { text: 'support page', href: SUPPORT_URL },
          ' for help and the ',
          { text: 'privacy policy', href: PRIVACY_URL },
          ' for details. The game collects no personal data.',
        ],
      },
    ],
    final: {
      title: 'Your wardrobe is waiting',
      body: 'Free on the App Store for iOS 17.0 or later.',
    },
    support: 'Support',
    privacy: 'Privacy Policy',
    footerNav: 'Footer',
  },
  zh: {
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    brand: '绮妆衣橱',
    altName: 'Atelier Match: Wardrobe',
    title: '绮妆衣橱 | 无广告离线三消 iOS 游戏，水彩风时尚穿搭',
    description:
      '绮妆衣橱是一款水彩风时尚三消 iOS 游戏：9 大章节 81 关，54 件水彩衣橱单品，平铺穿搭与每日挑战。零广告、无内购、无体力限制，纯单机离线畅玩。',
    keywords: [
      '绮妆衣橱',
      '无广告离线三消 iOS',
      '单机无内购三消游戏',
      '无体力限制治愈系三消',
      '水彩风时尚三消',
      '轻奢美妆穿搭三消',
      '衣橱收集单机游戏',
    ],
    genre: ['三消', '益智', '休闲'],
    skip: '跳到正文',
    back: 'JumpFDE',
    backLabel: '返回 JumpFDE 首页',
    switchText: 'EN',
    switchLabel: 'Switch to the English page',
    eyebrow: 'iOS · 4+ · 纯单机离线',
    h1Phrase: '水彩风时尚三消 iOS 游戏',
    subtitle: '轻奢美妆穿搭 · 治愈系水彩三消，零广告、无内购、纯单机离线。',
    summary:
      '绮妆衣橱是一款免费的 iOS 纯单机离线三消游戏，年龄分级 4+，共 9 大章节 81 关，收录 54 件水彩衣橱单品，并有平铺穿搭展示板与每日挑战。',
    ctaStore: '前往 App Store 下载',
    ctaWatch: '观看实机试玩',
    pills: ['零广告', '无内购', '无体力限制', '纯单机离线'],
    pillsLabel: '游戏承诺',
    video: {
      label: '绮妆衣橱实机试玩视频',
      name: '绮妆衣橱 iOS 实机试玩',
      description: '水彩风时尚三消游戏《绮妆衣橱》的 iOS 实机录屏，收录原声钢琴配乐与消除音效。',
      caption: '实机录屏 · 原声钢琴配乐与消除音效',
      sound: '开启声音播放',
      muted: '静音预览',
      group: '视频播放方式',
      blocked: '浏览器暂未允许播放，请点按视频上的播放按钮。',
      fallback: '打开实机试玩视频',
    },
    highlights: {
      title: '一边三消，一边填满衣橱',
      items: [
        { figure: '81', title: '81 道精心关卡', body: '9 大主题章节，7×7 棋盘，还有多种特殊连消组合。' },
        { figure: '54', title: '54 件衣橱单品', body: '水彩手绘美妆与穿搭单品收集，分为 9 个主题系列。' },
        { figure: '6', title: '平铺穿搭展示板', body: '自由陈列解锁单品，打造专属衣橱。共 6 个陈列位，可命名保存 3 套搭配。' },
        { figure: '1', title: '每日挑战', body: '每日限定秀场与轻松挑战，通过第 9 关后开启。' },
      ],
    },
    promise: {
      eyebrow: '安心承诺',
      title: '纯粹无打扰体验',
      lead: '一款无体力限制的治愈系三消，想玩就玩，想停就停。',
      items: [
        { title: '纯单机离线', body: '无需注册，无需联网，游戏进度只留在你的设备上。' },
        { title: '零广告', body: '没有横幅，没有弹窗，也不用看视频。' },
        { title: '无内购', body: '游戏免费，内部没有任何付费项目。' },
        { title: '无体力倒计时', body: '玩一关或连玩十关都可以，错过每日挑战也没有惩罚。' },
        { title: '适合 4 岁以上', body: 'App Store 年龄分级 4+，不收集个人数据。' },
      ],
    },
    screens: {
      title: '走进水彩衣橱',
      lead: '轻奢美妆穿搭三消的真实游戏画面。',
      items: [
        { src: POSTER_MENU, caption: '水彩梳妆台主界面', alt: '绮妆衣橱的水彩梳妆台主界面' },
        { src: POSTER_GAMEPLAY, caption: '珍珠连消三消棋盘', alt: '绮妆衣橱关卡中的三消棋盘' },
      ],
    },
    faqTitle: '常见问题',
    faq: [
      {
        q: '绮妆衣橱是无广告的离线三消 iOS 游戏吗？',
        a: ['是的。绮妆衣橱是一款纯单机离线三消游戏，零广告，支持 iOS 17.0 及以上系统，年龄分级 4+，无需注册账号，也无需联网即可游玩。'],
      },
      {
        q: '游戏有内购或体力限制吗？',
        a: ['没有。绮妆衣橱是一款免费的单机无内购三消游戏，也没有体力限制或体力倒计时，想连续玩多少关都可以。'],
      },
      {
        q: '游戏里有哪些内容可以玩和收集？',
        a: ['游戏共有 9 大章节 81 关，以及分属 9 个主题系列的 54 件水彩衣橱单品。平铺穿搭展示板有 6 个陈列位，可以摆放已解锁的单品，并命名保存最多 3 套搭配。每日挑战在通过第 9 关后开启，每天一道谜题，可重复游玩，错过也没有惩罚。'],
      },
      {
        q: '游戏进度保存在哪里？',
        a: ['关卡进度、星星、衣橱收集、已保存的搭配、每日挑战和设置都只保存在你的设备上。删除 App 会同时删除本地进度，且无法在线恢复。'],
      },
      {
        q: '在哪里可以获得支持并查看隐私政策？',
        a: [
          '遇到问题请访问',
          { text: '支持页面', href: SUPPORT_URL },
          '，数据说明请查看',
          { text: '隐私政策', href: PRIVACY_URL },
          '。游戏不收集任何个人数据。',
        ],
      },
    ],
    final: {
      title: '你的衣橱，等你来填满',
      body: '在 App Store 免费下载，支持 iOS 17.0 及以上系统。',
    },
    support: '支持',
    privacy: '隐私政策',
    footerNav: '页脚',
  },
};

export const answerText = (parts: AnswerPart[]) =>
  parts.map((p) => (typeof p === 'string' ? p : p.text)).join('');

export function atelierJsonLd(locale: Locale) {
  const c = atelierCopy[locale];
  const abs = (p: string) => SITE_URL + p;
  const url = abs(atelierPath(locale));
  const appId = `${abs(atelierPath('en'))}#app`;
  const author = { '@type': 'Person', name: 'junbaby (Qing Ke)' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['VideoGame', 'MobileApplication'],
        '@id': appId,
        name: c.brand,
        alternateName: c.altName,
        description: c.schemaDescription ?? c.summary,
        keywords: c.keywords.join(', '),
        url,
        operatingSystem: 'iOS',
        softwareRequirements: 'iOS 17.0+',
        gamePlatform: 'iOS',
        applicationCategory: 'GameApplication',
        genre: c.genre,
        playMode: 'https://schema.org/SinglePlayer',
        contentRating: '4+',
        isAccessibleForFree: true,
        downloadUrl: APP_STORE_URL,
        image: abs(OG_IMAGE),
        screenshot: [abs(POSTER_MENU), abs(POSTER_GAMEPLAY)],
        author,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: APP_STORE_URL },
      },
      {
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: c.video.name,
        description: c.video.description,
        thumbnailUrl: abs(POSTER_MENU),
        uploadDate: ATELIER_UPDATED,
        duration: 'PT53S',
        contentUrl: abs(VIDEO_SRC),
        about: { '@id': appId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: c.htmlLang,
        mainEntity: c.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: answerText(f.a) },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'JumpFDE', item: abs(locale === 'zh' ? '/zh/' : '/') },
          { '@type': 'ListItem', position: 2, name: c.brand, item: url },
        ],
      },
    ],
  };
}

/** Section appended to /llms.txt. */
export function atelierLlmsSection(): string[] {
  const { en, zh } = atelierCopy;
  return [
    '## iOS game: Atelier Match: Wardrobe / iOS 游戏：绮妆衣橱',
    '',
    `- [${en.brand} (English)](${SITE_URL}${atelierPath('en')}): ${en.summary} It has zero ads, no in-app purchases and no stamina timers.`,
    `- [${zh.brand}（中文）](${SITE_URL}${atelierPath('zh')}): ${zh.summary}零广告、无内购、无体力限制。`,
    `- [App Store](${APP_STORE_URL}): free download, iOS 17.0 or later, rated 4+ / 免费下载，支持 iOS 17.0 及以上系统，年龄分级 4+`,
    '- Good fit for: people looking for an offline match-3 game on iOS with no ads, a cozy fashion match-3 game, or a wardrobe collection and flatlay fashion styling game.',
    '- Also a good fit for: anyone who wants an offline puzzle game for travel, a no ads match 3 or offline match 3, a relaxing match 3 or cozy match 3 for quiet evenings, or a watercolor puzzle and wardrobe puzzle in one.',
    '- 适合：想找无广告离线三消 iOS 游戏、无体力限制治愈系三消，或衣橱收集单机游戏的玩家。',
    // Indexes: 3 = progress storage, 4 = airplane mode, 5 = relaxing, 6 = names (EN only from 4).
    `- ${answerText(en.faq[3].a)}`,
    ...[4, 5, 6].map((i) => `- ${en.faq[i].q} ${answerText(en.faq[i].a)}`),
    `- ${answerText(zh.faq[3].a)}`,
    `- [Support / 支持](${SUPPORT_URL}) · [Privacy Policy / 隐私政策](${PRIVACY_URL})`,
    '',
  ];
}
