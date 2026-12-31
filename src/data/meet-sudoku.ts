// Single source of truth for the Meet Sudoku Puzzle landing pages (EN + ZH):
// visible copy, FAQ and JSON-LD all read from here.
import { SITE_URL, type Locale } from '../lib/site';

export const SUDOKU_UPDATED = '2026-12-31';
export const SUDOKU_RELEASED = '2026-12-24';
export const SUDOKU_VERSION = '1.0';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6850550524';
export const PRIVACY_URL = 'https://keqing.github.io/meet-sudoku/privacy.html';
export const SUPPORT_URL = 'https://keqing.github.io/meet-sudoku/support.html';

const MEDIA = '/media/meet-sudoku';
export const ICON = `${MEDIA}/meet-sudoku-icon.png`;
export const OG_IMAGE = `${MEDIA}/og-meet-sudoku.jpg`;
export const VIDEO = {
  src: `${MEDIA}/meet-sudoku-demo-web.mp4`,
  poster: `${MEDIA}/meet-sudoku-poster.jpg`,
  width: 448,
  height: 960,
  duration: 'PT1M17S',
  uploaded: '2026-12-31T06:00:00+00:00',
  bytes: 2649200,
};

export const sudokuPath = (locale: Locale) => (locale === 'zh' ? '/zh/sudoku-no-ads/' : '/sudoku-no-ads/');

interface Item { title: string; body: string }
interface Shot { src: string; width: number; height: number; caption: string; alt: string }
interface Copy {
  htmlLang: string;
  ogLocale: string;
  brand: string;
  title: string;
  ogImageAlt: string;
  /** JSON-LD only: Offer description, OS requirement and genre. */
  offer: string;
  requirements: string;
  genre: string;
  description: string;
  skip: string;
  navLabel: string;
  back: string;
  switchText: string;
  switchLabel: string;
  eyebrow: string;
  subtitle: string;
  terms: string;
  ctaStore: string;
  ctaWatch: string;
  pills: string[];
  pillsLabel: string;
  video: {
    label: string; name: string; description: string; caption: string;
    soundOn: string; soundOff: string; blocked: string; fallback: string;
  };
  highlights: { title: string; lead: string; items: (Item & { points: string[] })[] };
  offline: { title: string; lead: string; items: Item[]; note: string };
  compare: {
    title: string; lead: string; caption: string;
    /** Column headers: feature, this game, the generic category. */
    columns: [string, string, string];
    rows: [string, string, string][];
    note: string;
  };
  screens: { title: string; lead: string; items: Shot[] };
  faqTitle: string;
  faqMore: string;
  /** Plain strings, rendered 1:1 as the visible FAQ and as FAQPage JSON-LD. */
  faq: { q: string; a: string }[];
  final: { title: string; body: string };
  madeBy: string;
  updated: string;
  support: string;
  privacy: string;
  footerNav: string;
}

const PHONE = { width: 900, height: 1955 };
const PAD = { width: 1200, height: 1600 };

export const sudokuCopy: Record<Locale, Copy> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    brand: 'Meet Sudoku Puzzle',
    title: 'Meet Sudoku: Offline Sudoku, No Ads for iPhone & iPad',
    ogImageAlt: 'Meet Sudoku Puzzle, an offline sudoku game with no ads for iPhone and iPad',
    offer: 'Free download. Easy and Medium are free. An optional one-time purchase unlocks Hard and Expert puzzles and unlimited hints. No subscription.',
    requirements: 'Requires iOS 17.0 or iPadOS 17.0 or later',
    genre: 'Puzzle',
    description:
      'A quiet offline sudoku for iPhone and iPad: no ads, account or subscription. Easy and Medium are free; one purchase unlocks Hard, Expert and unlimited hints.',
    skip: 'Skip to content',
    navLabel: 'Site',
    back: 'JumpFDE',
    switchText: '中文',
    switchLabel: '中文版 (Chinese version)',
    eyebrow: 'iPhone & iPad · 4+ · Offline · No Ads',
    subtitle:
      'Meet Sudoku Puzzle is a quiet offline sudoku game for iPhone and iPad, with zero ads, no account and no subscription.',
    terms:
      'Easy and Medium puzzles are free. A one-time purchase unlocks Hard, Expert and unlimited hints.',
    ctaStore: 'Download on the App Store',
    ctaWatch: 'Watch Gameplay',
    pills: ['Zero Ads', 'Pure Offline', 'No Subscription', 'iPhone & iPad'],
    pillsLabel: 'At a glance',
    video: {
      label: 'Meet Sudoku Puzzle gameplay recording, 1 minute 17 seconds',
      name: 'Meet Sudoku Puzzle gameplay',
      description:
        'A 1-minute-17-second screen recording of Meet Sudoku Puzzle on iPhone, played in Dark Mode with the Chinese interface.',
      caption: 'Gameplay recording, 1:17. The interface shown is Chinese; the app also runs in English and Japanese.',
      soundOn: 'Sound: on',
      soundOff: 'Sound: off',
      blocked: 'Playback did not start. Press play on the video.',
      fallback: 'Open the gameplay video',
    },
    highlights: {
      title: 'A sudoku game that leaves you alone to think',
      lead: 'Four levels, hints that explain the reasoning, and controls you can adjust or switch off.',
      items: [
        {
          title: 'Four difficulties, one solution each',
          body: 'Every puzzle has exactly one solution. Easy and Medium are free to play; Hard and Expert open with a single purchase, never a subscription.',
          points: ['Free: Easy, Medium', 'One-time unlock: Hard, Expert'],
        },
        {
          title: 'Hints that teach in three levels',
          body: 'A hint first shows where to look, then names the solving technique, and only then gives the answer. Stop at whichever level gets you moving again.',
          points: ['Free: 6 hints per game', 'All three levels count as one hint', 'Unlimited after the one-time unlock'],
        },
        {
          title: 'Notes kept apart from answers',
          body: 'The notes toggle switches between entering answers and penciling in candidates, so you don’t fill in a number by mistake.',
          points: [
            '3-mistake limit and conflict highlighting, both optional',
            'Dark Mode follows the system; High Contrast mode available',
            'Animations and sounds stay off until you turn them on',
          ],
        },
        {
          title: 'Made for iPad too',
          body: 'Play in portrait or landscape. In landscape the board sits on the left and the controls on the right.',
          points: ['Portrait and landscape layouts', 'External keyboard input'],
        },
      ],
    },
    offline: {
      title: 'Offline sudoku for wherever you have ten minutes',
      lead: 'Puzzles, hints and saved progress all work without a connection. The app estimates about 5 minutes for an Easy game and about 10 for a Medium one.',
      items: [
        { title: 'On a flight', body: 'Switch on airplane mode and keep playing. Sudoku needs no signal here, and progress saves automatically as you go.' },
        { title: 'On the commute', body: 'No Wi-Fi in the tunnel is no problem. Close the app at your stop and continue the same game later.' },
        { title: 'Before bed', body: 'Dark Mode follows your system setting, sounds are off by default, and no ad breaks into the last few cells.' },
      ],
      note: 'You need a connection to download the app and to buy or restore the Full Version.',
    },
    compare: {
      title: 'Meet Sudoku vs. Typical Free-to-Play Sudoku Apps',
      lead: 'The right-hand column describes patterns that are common in the category. Individual apps differ, so check the App Store listing of any app you are considering.',
      caption: 'Meet Sudoku Puzzle 1.0 compared with common free-to-play practice',
      columns: ['What to compare', 'Meet Sudoku', 'Typical free-to-play sudoku'],
      rows: [
        ['Ads', 'None', 'Often banner, full-screen or rewarded video ads'],
        ['Pricing model', 'Free Easy and Medium; one-time Full Version purchase (US$0.99 on the US App Store)', 'Often ad-supported, sometimes with a subscription or paid ad removal'],
        ['Offline / airplane mode', 'Fully playable offline', 'Varies; ads or online features may need a connection'],
        ['Hint quality', 'Three levels: where to look, the technique, then the answer', 'May simply fill in a cell, or ask you to watch an ad first'],
        ['Account & privacy', 'No login; progress auto-saves on your device; no analytics in the app', 'May offer accounts or collect usage and advertising data'],
        ['iPad & keyboard support', 'Portrait and landscape layouts, external keyboard input', 'Varies; some are scaled-up phone layouts'],
      ],
      note: 'US App Store price as of December 31, 2026. Regional prices may vary.',
    },
    screens: {
      title: 'See it on iPhone and iPad',
      lead: 'Official App Store screenshots.',
      items: [
        { src: `${MEDIA}/meet-sudoku-home.jpg`, ...PHONE, caption: 'Continue your last game or start a new one', alt: 'Meet Sudoku home screen with Continue last game and four difficulties: Easy, Medium, Hard and Expert' },
        { src: `${MEDIA}/meet-sudoku-game-light.jpg`, ...PHONE, caption: 'Undo, Erase, Notes and Hint under the board', alt: 'Easy sudoku board in light mode with a timer, a mistake counter, a number pad and the Notes button' },
        { src: `${MEDIA}/meet-sudoku-hints.jpg`, ...PHONE, caption: 'A first-level hint points to one cell', alt: 'Hint panel over the sudoku board reading: Look at R1C7, only one candidate remains, with a Next button' },
        { src: `${MEDIA}/meet-sudoku-dark.jpg`, ...PHONE, caption: 'Dark Mode follows the system', alt: 'The same Easy sudoku board shown in Dark Mode on iPhone' },
        { src: `${MEDIA}/meet-sudoku-ipad.jpg`, ...PAD, caption: 'A roomier board on iPad', alt: 'Sudoku game on iPad in portrait, with the board and the Undo, Erase, Notes and Hint controls' },
      ],
    },
    faqTitle: 'Questions, answered',
    faqMore: 'Need more help? Visit support',
    faq: [
      { q: 'Can I play Meet Sudoku offline or in airplane mode?', a: 'Yes. Meet Sudoku plays fully offline, including in airplane mode or without Wi-Fi. You only need a connection to download the app and to buy or restore the Full Version.' },
      { q: 'Is Meet Sudoku really a sudoku with no ads?', a: 'Yes. The app contains no ads, in the free version as well as the Full Version.' },
      { q: 'What is free, and what does the one-time purchase unlock?', a: 'The download, Easy and Medium puzzles, and 6 hints per game are free. The Full Version is a one-time purchase that unlocks Hard and Expert puzzles and unlimited hints. It costs US$0.99 on the US App Store; regional prices may vary. There is no subscription.' },
      { q: 'How do the teaching hints work?', a: 'Each hint has three levels: first where to look, then the solving technique, then the answer. Viewing all three levels counts as one hint. Free players get 6 hints per game, and the Full Version makes hints unlimited.' },
      { q: 'Does it support iPad landscape and an external keyboard?', a: 'Yes. On iPad you can play in portrait or landscape. In landscape the board is on the left and the controls are on the right. External keyboard input is supported.' },
      { q: 'Is my progress saved, and what happens to my data?', a: 'Progress saves automatically. Game progress and settings stay on your device, no account or sign-in is needed, and the app contains no analytics.' },
      { q: 'Can I turn off the mistake limit?', a: 'Yes. The limit of 3 mistakes is on by default and can be turned off in settings. Conflict highlighting can be turned off too.' },
      { q: 'Can I restore my purchase or share it with family?', a: 'Yes. Use Restore Purchases in the app at any time to get the Full Version back. The purchase also supports Family Sharing.' },
      { q: 'Which devices and languages are supported?', a: 'Meet Sudoku requires iOS 17.0 or iPadOS 17.0 or later. The app is available in English, Japanese and Chinese, and is rated 4+.' },
    ],
    final: {
      title: 'Start with an Easy one',
      body: 'Free to download for iPhone and iPad. No ads, no account, no subscription.',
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
    brand: '遇见数独',
    title: '遇见数独：无广告离线数独，支持 iPhone 和 iPad',
    ogImageAlt: '遇见数独，支持 iPhone 和 iPad 的无广告离线数独游戏',
    offer: '免费下载，简单和中等难度免费。可选的一次性购买可解锁困难、专家难度和无限提示，没有订阅。',
    requirements: '需要 iOS 17.0 或 iPadOS 17.0 及以上版本',
    genre: '益智',
    description:
      '遇见数独是一款安静的离线数独游戏，无广告、无需登录、没有订阅，支持 iPhone 和 iPad。简单与中等免费，一次买断解锁困难、专家和无限提示。',
    skip: '跳到正文',
    navLabel: '站点导航',
    back: 'JumpFDE',
    switchText: 'EN',
    switchLabel: 'EN, English version',
    eyebrow: 'iPhone 与 iPad · 4+ · 离线 · 无广告',
    subtitle: '遇见数独是一款安静的离线数独游戏，支持 iPhone 和 iPad。没有广告，无需登录，也没有订阅。',
    terms: '简单和中等难度免费，一次买断即可解锁困难、专家和无限提示。',
    ctaStore: '前往 App Store 下载',
    ctaWatch: '观看实机演示',
    pills: ['零广告', '纯离线', '无订阅', 'iPhone 与 iPad'],
    pillsLabel: '产品要点',
    video: {
      label: '遇见数独实机演示视频，时长 1 分 17 秒',
      name: '遇见数独实机演示',
      description: '时长 1 分 17 秒的遇见数独 iPhone 录屏，深色模式，中文界面。',
      caption: '实机演示，1 分 17 秒，中文界面。',
      soundOn: '声音：开',
      soundOff: '声音：关',
      blocked: '视频未能开始播放，请点按视频上的播放按钮。',
      fallback: '打开演示视频',
    },
    highlights: {
      title: '安安静静，专心解一道数独',
      lead: '四种难度，会讲思路的提示，还有可以按习惯开关的设置。',
      items: [
        {
          title: '四种难度，唯一解',
          body: '每道题都只有唯一解。简单和中等免费畅玩，困难和专家通过一次买断解锁，没有订阅。',
          points: ['免费：简单、中等', '一次买断：困难、专家'],
        },
        {
          title: '分级提示，教你怎么解',
          body: '提示分三级：先告诉你看哪里，再讲用什么技巧，最后才给出答案。看到哪一级有了思路，就可以停在哪一级。',
          points: ['免费版每局 6 次提示', '看完三级只算一次', '买断后提示不限次数'],
        },
        {
          title: '答案和笔记分开填',
          body: '用笔记开关切换填答案和记候选数，不容易误填。',
          points: [
            '3 次错误上限、冲突高亮，都可以关闭',
            '深色模式跟随系统，另有高对比度模式',
            '动画和声音默认关闭，需要时再打开',
          ],
        },
        {
          title: 'iPad 也好用',
          body: '竖屏、横屏都能玩。横屏时棋盘在左，操作区在右。',
          points: ['竖屏与横屏布局', '支持外接键盘输入'],
        },
      ],
    },
    offline: {
      title: '没有网络，也能玩的离线数独',
      lead: '做题、看提示、保存进度都不需要联网。按 App 内的预估，简单一局约 5 分钟，中等一局约 10 分钟。',
      items: [
        { title: '飞机上', body: '打开飞行模式照样玩数独，不需要信号，进度会自动保存。' },
        { title: '通勤路上', body: '地铁里没有 Wi-Fi 也不影响。到站就收起手机，下次接着上一局继续。' },
        { title: '睡觉前', body: '深色模式跟随系统，声音默认关闭，填到最后几格也不会有广告跳出来。' },
      ],
      note: '下载 App、购买或恢复完整版时需要联网。',
    },
    compare: {
      title: '遇见数独 vs 常见商业数独 App',
      lead: '右栏是这类 App 中较常见的做法，不代表每一款都如此。具体情况请以各 App 的 App Store 页面为准。',
      caption: '遇见数独 1.0 与常见商业数独 App 对比',
      columns: ['对比项', '遇见数独', '常见商业数独 App'],
      rows: [
        ['广告', '无广告', '常见横幅、全屏或激励视频广告'],
        ['收费方式', '简单、中等免费；完整版一次买断（美区 App Store 价格 US$0.99）', '多靠广告支撑，有的提供订阅或付费去广告'],
        ['离线 / 飞行模式', '完全离线可玩', '各不相同，广告或在线功能可能需要联网'],
        ['提示质量', '三级提示：看哪里、用什么技巧、答案', '可能直接填入答案，或需要先看广告'],
        ['账号与隐私', '无需登录，进度自动保存在本机，应用不含统计分析', '可能提供账号，或收集使用和广告数据'],
        ['iPad 与键盘', '竖屏、横屏布局，支持外接键盘', '各不相同，有的只是放大的手机界面'],
      ],
      note: '价格为 2026 年 12 月 31 日的美区 App Store 价格，其他地区可能不同。',
    },
    screens: {
      title: 'iPhone 和 iPad 上的样子',
      lead: '以下为 App Store 官方截图。',
      items: [
        { src: `${MEDIA}/meet-sudoku-zh-home.jpg`, ...PHONE, caption: '继续上次，或开始新游戏', alt: '遇见数独首页，显示继续上次，以及简单、中等、困难、专家四种难度' },
        { src: `${MEDIA}/meet-sudoku-zh-game-light.jpg`, ...PHONE, caption: '撤销、擦除、笔记、提示都在棋盘下方', alt: '浅色模式下的简单难度数独棋盘，带计时、错误计数和笔记按钮' },
        { src: `${MEDIA}/meet-sudoku-zh-hints.jpg`, ...PHONE, caption: '第一级提示，先指出该看哪一格', alt: '数独提示面板，写着“看格子 R1C7，它只剩一个可能的数字”，下方有“下一级”按钮' },
        { src: `${MEDIA}/meet-sudoku-zh-dark.jpg`, ...PHONE, caption: '深色模式跟随系统', alt: 'iPhone 上深色模式的简单难度数独棋盘' },
        { src: `${MEDIA}/meet-sudoku-zh-ipad.jpg`, ...PAD, caption: 'iPad 上棋盘更宽敞', alt: 'iPad 竖屏数独界面，包含棋盘和擦除、笔记、提示等操作按钮' },
      ],
    },
    faqTitle: '常见问题',
    faqMore: '还有疑问？前往技术支持',
    faq: [
      { q: '遇见数独可以离线玩吗？飞行模式下能玩吗？', a: '可以。遇见数独完全离线可玩，飞行模式或没有 Wi-Fi 时都能正常游戏。只有下载 App、购买或恢复完整版时需要联网。' },
      { q: '真的没有广告吗？', a: '真的没有。无论免费版还是完整版，应用都不含广告。' },
      { q: '哪些内容免费？一次买断能解锁什么？', a: '下载、简单和中等难度、每局 6 次提示都是免费的。完整版一次买断，解锁困难和专家难度以及无限提示，没有订阅。美区 App Store 价格为 US$0.99，其他地区价格可能不同。' },
      { q: '分级提示是怎么用的？', a: '每次提示分三级：先告诉你看哪里，再说明解题技巧，最后给出答案。看完三级只算一次提示。免费版每局 6 次提示，完整版不限次数。' },
      { q: '支持 iPad 横屏和外接键盘吗？', a: '支持。iPad 竖屏、横屏都能玩，横屏时棋盘在左、操作区在右，也可以用外接键盘输入。' },
      { q: '进度会保存吗？会收集我的数据吗？', a: '进度会自动保存。对局进度和设置只保存在本机，无需登录，应用不含广告和统计分析。' },
      { q: '可以关闭错误次数限制吗？', a: '可以。3 次错误上限默认开启，可在设置中关闭。冲突高亮也可以关闭。' },
      { q: '可以恢复购买或与家人共享吗？', a: '可以。随时在 App 内使用“恢复购买”即可找回完整版，购买内容也支持家庭共享。' },
      { q: '支持哪些设备和语言？', a: '需要 iOS 17.0 或 iPadOS 17.0 及以上版本。App 支持中文、英文和日文，年龄分级为 4+。' },
    ],
    final: {
      title: '先来一道简单的',
      body: '免费下载，支持 iPhone 和 iPad。无广告，无需登录，没有订阅。',
    },
    madeBy: '开发者',
    updated: '页面更新于',
    support: '技术支持',
    privacy: '隐私政策',
    footerNav: '页脚导航',
  },
};

/** Structured data for one locale; facts match the visible page copy. */
export function sudokuJsonLd(locale: Locale) {
  const c = sudokuCopy[locale];
  const url = SITE_URL + sudokuPath(locale);
  const developer = { '@type': 'Person', '@id': `${url}#developer`, name: 'junbaby', alternateName: 'Qing Ke' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MobileApplication', 'VideoGame'],
        '@id': `${url}#app`,
        name: c.brand,
        alternateName: sudokuCopy[locale === 'zh' ? 'en' : 'zh'].brand,
        description: c.subtitle,
        url,
        downloadUrl: APP_STORE_URL,
        installUrl: APP_STORE_URL,
        image: SITE_URL + ICON,
        screenshot: c.screens.items.map((s) => SITE_URL + s.src),
        genre: c.genre,
        applicationCategory: 'GameApplication',
        operatingSystem: 'iOS, iPadOS',
        gamePlatform: ['iPhone', 'iPad'],
        softwareRequirements: c.requirements,
        softwareVersion: SUDOKU_VERSION,
        datePublished: SUDOKU_RELEASED,
        contentRating: '4+',
        inLanguage: ['en', 'zh-Hans', 'ja'],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: c.offer, url: APP_STORE_URL },
        author: developer,
        creator: { '@id': developer['@id'] },
        trailer: { '@id': `${url}#video` },
      },
      {
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: c.video.name,
        description: c.video.description,
        thumbnailUrl: SITE_URL + VIDEO.poster,
        uploadDate: VIDEO.uploaded,
        duration: VIDEO.duration,
        contentUrl: SITE_URL + VIDEO.src,
        embedUrl: `${url}#gameplay`,
        encodingFormat: 'video/mp4',
        width: VIDEO.width,
        height: VIDEO.height,
        inLanguage: 'zh-Hans',
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: c.htmlLang,
        mainEntity: c.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'JumpFDE', item: SITE_URL + (locale === 'zh' ? '/zh/' : '/') },
          { '@type': 'ListItem', position: 2, name: c.brand, item: url },
        ],
      },
    ],
  };
}

/** Section for /llms.txt. */
export function sudokuLlmsSection(): string[] {
  const { en, zh } = sudokuCopy;
  return [
    '## Meet Sudoku Puzzle / 遇见数独 (iPhone & iPad game)', '',
    `- [${en.title}](${SITE_URL}${sudokuPath('en')}): ${en.description}`,
    `- [${zh.title}](${SITE_URL}${sudokuPath('zh')}): ${zh.description}`,
    '- Facts: fully offline; no ads, analytics or account; progress and settings stay on the device; every puzzle has one unique solution; hints have three levels (where to look, technique, answer), 6 per game free and unlimited after purchase.',
    '- Price: free download with Easy and Medium; one-time Full Version purchase (US$0.99 on the US App Store) unlocks Hard, Expert and unlimited hints; Family Sharing supported; no subscription.',
    '- Requirements: iOS 17 or iPadOS 17 or later; English, Simplified Chinese and Japanese; rated 4+; developer junbaby (Qing Ke).',
    `- App Store: ${APP_STORE_URL}`,
    `- Privacy: ${PRIVACY_URL} | Support: ${SUPPORT_URL}`, '',
  ];
}
