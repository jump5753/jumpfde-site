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

type FaqId = 'overview' | 'free' | 'offline' | 'different' | 'progress' | 'content' | 'relaxing' | 'names' | 'support';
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
  highlights: { title: string; lead: string; items: (Item & { figure: string; points: string[] })[] };
  offline: { title: string; lead: string; items: Item[] };
  promise: { eyebrow: string; title: string; lead: string; items: Item[] };
  compare: {
    title: string;
    lead: string;
    caption: string;
    /** Column headers: feature, this game, the generic category. */
    columns: [string, string, string];
    rows: [string, string, string][];
    note: AnswerPart[];
  };
  screens: { title: string; lead: string; items: { src: string; caption: string; alt: string }[] };
  faqTitle: string;
  /** Rendered as the visible FAQ and as FAQPage JSON-LD; llms.txt picks entries by id. */
  faq: { id: FaqId; q: string; a: AnswerPart[] }[];
  final: { title: string; body: string };
  madeBy: string;
  updated: string;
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
      lead: 'Atelier Match: Wardrobe has 81 levels in 9 themed chapters and 54 watercolor pieces to collect, plus a styling board and one new puzzle each day.',
      items: [
        { figure: '81', title: '81 Handcrafted Levels', body: 'Match your way through themed chapters on a 7×7 board, with special combos to discover.', points: ['9 themed chapters', 'No timers between levels'] },
        { figure: '54', title: '54 Wardrobe Pieces', body: 'Collect watercolor fashion and beauty items and fill your wardrobe as you play.', points: ['9 themed collections', 'Stored on your device'] },
        { figure: '6', title: 'Flatlay Styling Board', body: 'Arrange and style the pieces you have unlocked, then name the looks you want to keep.', points: ['6 slots per board', 'Up to 3 named looks'] },
        { figure: '1', title: 'Daily Challenges', body: 'Daily Runway opens after you clear Level 9, with one puzzle each day that you can replay.', points: ['Badge and monthly calendar', 'No penalty for a missed day'] },
      ],
    },
    offline: {
      title: 'Where can you play without Wi-Fi?',
      lead: 'Anywhere. Once Atelier Match: Wardrobe is installed, every level, wardrobe piece and styling board works without a connection.',
      items: [
        { title: 'Airplane mode and long flights', body: 'Install it before you board, switch on airplane mode and keep playing. Levels and Daily Runway need no connection.' },
        { title: 'Commutes with no Wi-Fi', body: 'Losing signal in a tunnel does not interrupt a level. This offline puzzle game has no account to sign in to.' },
        { title: 'Unwinding at bedtime', body: 'Play one level or several, with soft watercolor art and piano music. No ads break in and no energy timer decides when you stop.' },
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
    compare: {
      title: 'Atelier Match: Wardrobe vs. Typical Free-to-Play Match-3 Games',
      lead: 'The short version: Atelier Match: Wardrobe has no ads, purchases or energy timers, and it runs fully offline.',
      caption: 'Ads, purchases, timers, offline play, progress and art compared',
      columns: ['Feature', 'Atelier Match: Wardrobe', 'Typical free-to-play match-3'],
      rows: [
        ['Ads', 'None', 'Often includes video or banner ads'],
        ['In-app purchases / paywalls', 'None. The whole game is free', 'Often sells boosters, currency or extra moves'],
        ['Stamina / energy timers', 'None. Play as many levels as you like', 'Often limits play with lives or energy that refill over time'],
        ['Offline / airplane mode', 'Fully playable offline once installed', 'Varies. Some features often need a connection'],
        ['Progress privacy', 'Stored only on your device, with no account', 'Often offers accounts or cloud sync'],
        ['Art direction', 'Watercolor fashion and beauty pieces', 'Varies. Bright, glossy styles are common'],
      ],
      note: [
        'The right-hand column describes common patterns in the category, not any specific game, and individual titles vary. For how Atelier Match: Wardrobe handles data, see the ',
        { text: 'privacy policy', href: PRIVACY_URL },
        '.',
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
        id: 'overview',
        q: 'Is Atelier Match: Wardrobe an offline match-3 game for iOS with no ads?',
        a: ['Yes. Atelier Match: Wardrobe is a pure offline match 3 game for one player, with zero ads. It requires iOS 17.0 or later, is rated 4+, and needs no account or internet connection to play.'],
      },
      {
        id: 'free',
        q: 'Are there really no ads, in-app purchases or energy timers?',
        a: ['Yes, really. Atelier Match: Wardrobe is free, with zero ads, no in-app purchases and no stamina or energy timers, so you can play as many levels in a row as you like.'],
      },
      {
        id: 'offline',
        q: 'Is Atelier Match a true no-wifi, airplane mode game?',
        a: ['Yes. Once installed, Atelier Match: Wardrobe works as an airplane mode game and a no wifi puzzle game: levels, wardrobe pieces and styling are all playable without a connection.'],
      },
      {
        id: 'different',
        q: 'How is it different from other fashion match-3 games?',
        a: ['Atelier Match: Wardrobe combines 81 match-3 levels with 54 collectible watercolor pieces and a flatlay styling board. Many free-to-play match-3 games rely on ads, purchases or energy timers; this one has none of them and works fully offline.'],
      },
      {
        id: 'content',
        q: 'What can I play and collect?',
        a: ['The game has 81 levels across 9 chapters, 54 watercolor wardrobe pieces in 9 themed collections, and a 6-slot flatlay styling board that saves up to 3 named looks. Daily challenges unlock after Level 9, with one replayable puzzle each day and no penalty for missing a day.'],
      },
      {
        id: 'progress',
        q: 'Where is my game progress saved?',
        a: ['Level progress, stars, wardrobe pieces, saved looks, daily challenges and settings are stored only on your device. Deleting the app deletes that progress, and it cannot be restored online.'],
      },
      {
        id: 'relaxing',
        q: 'Is it a relaxing match 3 game?',
        a: ['Yes. It is a cozy puzzle game with watercolor art and an original piano soundtrack. There are no ads, no energy timers and no penalty for missing a daily challenge, so you can stop and return whenever you like.'],
      },
      {
        id: 'names',
        q: 'Is this the game called Atelier Match or Atelier Wardrobe?',
        a: ['Yes. The full name is Atelier Match: Wardrobe, so you may see it shortened to Atelier Match, Atelier Wardrobe or Atelier Match Wardrobe. Its Chinese name is 绮妆衣橱.'],
      },
      {
        id: 'support',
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
    madeBy: 'Made by',
    updated: 'Page updated',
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
      lead: '绮妆衣橱共有 9 大主题章节 81 关、54 件水彩单品可收集，还有穿搭展示板和每天一道的新谜题。',
      items: [
        { figure: '81', title: '81 道精心关卡', body: '在 7×7 棋盘上闯过一个个主题章节，发现多种特殊连消组合。', points: ['9 大主题章节', '关卡之间无需等待'] },
        { figure: '54', title: '54 件衣橱单品', body: '边玩边收集水彩美妆与穿搭单品，慢慢填满自己的衣橱。', points: ['9 个主题系列', '收藏保存在本机'] },
        { figure: '6', title: '平铺穿搭展示板', body: '自由陈列已解锁的单品，为喜欢的搭配命名并保存。', points: ['6 个陈列位', '最多保存 3 套命名搭配'] },
        { figure: '1', title: '每日挑战', body: '通过第 9 关后开启每日秀场，每天一道谜题，可以重复游玩。', points: ['徽章与月历记录', '错过一天也没有惩罚'] },
      ],
    },
    offline: {
      title: '没有网络，哪些时候可以玩？',
      lead: '随时都可以。绮妆衣橱安装完成后，关卡、衣橱收集和穿搭展示都无需联网，是一款衣橱收集单机游戏。',
      items: [
        { title: '飞行模式与长途航班', body: '登机前装好游戏，打开飞行模式也能继续玩。关卡和每日秀场都不需要网络。' },
        { title: '通勤路上没有 Wi-Fi', body: '地铁进隧道、信号中断，都不会打断正在玩的关卡，也不需要登录账号。' },
        { title: '睡前放松一会儿', body: '水彩画面配上钢琴曲，玩一关或多玩几关都行。没有广告插播，也没有体力限制催你停下。' },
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
    compare: {
      title: '绮妆衣橱 vs 常见商业三消手游',
      lead: '简单来说：绮妆衣橱没有广告、内购和体力限制，并且可以完全离线游玩。',
      caption: '广告、内购、体力、离线、进度与画风对比',
      columns: ['对比项', '绮妆衣橱', '常见商业三消手游'],
      rows: [
        ['广告', '没有', '常见视频或横幅广告'],
        ['内购 / 付费门槛', '没有，全部内容免费', '常出售道具、游戏货币或额外步数'],
        ['体力 / 能量倒计时', '没有，想玩多少关都可以', '常用随时间恢复的体力或生命值限制游玩'],
        ['离线 / 飞行模式', '安装后可完全离线游玩', '因游戏而异，部分功能常需联网'],
        ['进度与隐私', '只保存在你的设备上，无需账号', '常提供账号登录或云端同步'],
        ['美术风格', '水彩风时尚美妆与穿搭单品', '因游戏而异，明亮光泽的风格较常见'],
      ],
      note: [
        '右侧一列描述的是这类游戏的常见做法，并非针对某一款游戏，具体情况因游戏而异。绮妆衣橱如何处理数据，请查看',
        { text: '隐私政策', href: PRIVACY_URL },
        '。',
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
        id: 'overview',
        q: '绮妆衣橱是无广告的离线三消 iOS 游戏吗？',
        a: ['是的。绮妆衣橱是一款纯单机离线三消游戏，零广告，支持 iOS 17.0 及以上系统，年龄分级 4+，无需注册账号，也无需联网即可游玩。'],
      },
      {
        id: 'free',
        q: '真的没有广告、内购和体力限制吗？',
        a: ['真的没有。绮妆衣橱是一款免费的单机无内购三消游戏，零广告，也没有体力限制或体力倒计时，想连续玩多少关都可以。'],
      },
      {
        id: 'offline',
        q: '没有 Wi-Fi 或开启飞行模式也能玩吗？',
        a: ['可以。绮妆衣橱安装完成后，关卡、衣橱收集和穿搭展示都无需联网，飞行模式下也能正常游玩。'],
      },
      {
        id: 'different',
        q: '绮妆衣橱和其他时尚三消游戏有什么不同？',
        a: ['绮妆衣橱把 81 关三消、54 件水彩单品收集和平铺穿搭展示板放在一起。许多商业三消手游依靠广告、内购或体力限制，而绮妆衣橱三者都没有，并且可以完全离线游玩。'],
      },
      {
        id: 'content',
        q: '游戏里有哪些内容可以玩和收集？',
        a: ['游戏共有 9 大章节 81 关、分属 9 个主题系列的 54 件水彩衣橱单品，以及有 6 个陈列位、最多保存 3 套命名搭配的平铺穿搭展示板。每日挑战在通过第 9 关后开启，每天一道谜题，可重复游玩，错过也没有惩罚。'],
      },
      {
        id: 'progress',
        q: '游戏进度保存在哪里？',
        a: ['关卡进度、星星、衣橱收集、已保存的搭配、每日挑战和设置都只保存在你的设备上。删除 App 会同时删除本地进度，且无法在线恢复。'],
      },
      {
        id: 'relaxing',
        q: '绮妆衣橱适合用来放松吗？',
        a: ['适合。它是一款水彩风时尚三消，配有原创钢琴曲，没有广告和体力限制，错过每日挑战也没有惩罚，想停就停，想玩再回来。'],
      },
      {
        id: 'support',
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
    madeBy: '开发者：',
    updated: '页面更新于',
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
const faqLines = (copy: (typeof atelierCopy)[keyof typeof atelierCopy], ids: FaqId[]) =>
  copy.faq.filter((f) => ids.includes(f.id)).map((f) => `- ${f.q} ${answerText(f.a)}`);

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
    ...faqLines(en, ['content', 'offline', 'different', 'progress', 'relaxing', 'names']),
    ...faqLines(zh, ['content', 'offline', 'different', 'progress']),
    `- [Support / 支持](${SUPPORT_URL}) · [Privacy Policy / 隐私政策](${PRIVACY_URL})`,
    '',
  ];
}
