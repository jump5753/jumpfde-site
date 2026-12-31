// Single source of truth for the Retro Pixel Snake landing pages (EN + ZH):
// visible copy, FAQ, JSON-LD and the llms.txt section all read from here.
// Facts come from the App Store listing (checked 2026-12-31). The listing does not
// say whether the game works offline or contains ads, so neither is claimed here.
import { SITE_URL, type Locale } from '../lib/site';

export const SNAKE_UPDATED = '2026-12-31';
export const SNAKE_RELEASED = '2026-12-22';
export const SNAKE_VERSION = '1.0';
export const OFFICIAL_NAME = '像素贪吃蛇：经典街机';
export const ENGLISH_NAME = 'Retro Pixel Snake';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6850587003';
export const PRIVACY_URL = 'https://snake.fuxiword.com/privacy.html';
export const SUPPORT_URL = 'https://snake.fuxiword.com/support.html';

const MEDIA = '/media/pixel-snake';
export const ICON = `${MEDIA}/pixel-snake-icon.png`;
export const OG_IMAGE = `${MEDIA}/og-pixel-snake.jpg`;
export const SHOT = { width: 900, height: 1957 };
export const SHOT_KEYS = ['home', 'game', 'leaderboard', 'login'] as const;
export type ShotKey = (typeof SHOT_KEYS)[number];
export const shotSrc = (key: ShotKey) => `${MEDIA}/pixel-snake-${key}.jpg`;

export const snakePath = (locale: Locale) => (locale === 'zh' ? '/zh/retro-pixel-snake/' : '/retro-pixel-snake/');

interface Item { title: string; body: string }
interface Copy {
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  ogImageAlt: string;
  brand: string;
  skip: string;
  navLabel: string;
  back: string;
  switchText: string;
  switchLabel: string;
  eyebrow: string;
  officialLabel: string;
  pitch: string;
  heroNote: string;
  ctaStore: string;
  ctaMore: string;
  pillsLabel: string;
  pills: string[];
  answer: { title: string; body: string[] };
  play: { title: string; lead: string; rules: Item[]; speedsTitle: string; speedsBody: string; speeds: { name: string; note: string }[]; caption: string };
  login: { title: string; lead: string; items: Item[]; hoursTitle: string; hoursBody: string };
  boards: { title: string; lead: string; gridCaption: string; gridCorner: string; periods: string[]; speeds: string[]; cell: string; points: string[]; accountTitle: string; account: string[]; caption: string };
  gallery: { title: string; lead: string };
  shots: Record<ShotKey, { alt: string; caption: string }>;
  compare: { title: string; lead: string; caption: string; columns: string[]; rows: [string, string, string][]; note: string };
  details: { title: string; rows: [string, string][] };
  faqTitle: string;
  faqMore: string;
  faq: { q: string; a: string }[];
  final: Item;
  madeBy: string;
  updated: string;
  footerNav: string;
  privacy: string;
  support: string;
  genre: string[];
}

export const snakeCopy: Record<Locale, Copy> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    title: 'Retro Pixel Snake | Classic Arcade Snake Game for iPhone',
    description: 'A free retro pixel snake game for iOS: swipe to steer, pick one of three speeds, start without a login and keep your best score on your iPhone.',
    ogImageAlt: 'Retro Pixel Snake, a classic pixel snake game for iPhone',
    brand: ENGLISH_NAME,
    skip: 'Skip to content',
    navLabel: 'Page navigation',
    back: 'JumpFDE',
    switchText: '中文',
    switchLabel: '切换到中文',
    eyebrow: 'iPhone · 4+ · Free · No login needed to play',
    officialLabel: 'On the App Store as',
    pitch: 'The classic arcade snake, on iPhone. Swipe to turn, eat to grow, and stay clear of the walls and your own tail. Choose from three speeds, keep a local high score without an account, or sign up to join the leaderboards.',
    heroNote: 'Signed-out play is limited to 1 hour a day, Saturday and Sunday, 08:00–18:00.',
    ctaStore: 'Get it on the App Store',
    ctaMore: 'See how it plays',
    pillsLabel: 'At a glance',
    pills: ['Swipe controls', 'Slow, Medium, Fast', 'High score saved on device', 'Top-100 leaderboards'],
    answer: {
      title: 'What is Retro Pixel Snake?',
      body: [
        'Retro Pixel Snake (像素贪吃蛇：经典街机) is a free classic snake game for iPhone, made by junbaby (Qing Ke) and released on December 22, 2026.',
        'You swipe to steer a pixel snake at Slow, Medium or Fast speed, and a run ends when it hits a wall or itself.',
        'You can play without logging in, with your high score saved on the device; an optional account uploads scores to all-time and weekly top-100 leaderboards.',
      ],
    },
    play: {
      title: 'Classic snake rules, controlled by swiping',
      lead: 'If you have played snake before, you already know this one. There is one board, one snake and one goal: beat your last score.',
      rules: [
        { title: 'Swipe to turn', body: 'Swipe up, down, left or right on the screen to change direction.' },
        { title: 'Eat to grow', body: 'Each piece of food makes the snake longer and adds to your score.' },
        { title: 'Avoid walls and yourself', body: 'Hitting a wall or the snake’s own body ends the game.' },
        { title: 'Pause when you need to', body: 'Tap the pause button to stop, then the start button to carry on.' },
      ],
      speedsTitle: 'Three speeds',
      speedsBody: 'Pick a speed on the home screen before you start. Each one has its own leaderboards.',
      speeds: [
        { name: 'Slow', note: 'Selected by default' },
        { name: 'Medium', note: 'A step up' },
        { name: 'Fast', note: 'The quickest of the three' },
      ],
      caption: 'A game in progress on the cream pixel board.',
    },
    login: {
      title: 'No login needed to play',
      lead: 'Open the game, choose a speed and start. Without an account, your highest score is still saved on your iPhone.',
      items: [
        { title: 'A quick break', body: 'The rules take seconds to learn, and a run is over as soon as the snake crashes.' },
        { title: 'Waiting in line', body: 'Swipes are the only steering you need. If your turn comes up, pause and continue afterwards.' },
        { title: 'On the way somewhere', body: 'As a passenger, start on Slow and move up a speed once the turns feel easy.' },
      ],
      hoursTitle: 'When you can play signed out',
      hoursBody: 'The game has a minor mode. Players under 18, and anyone who is not logged in, can play for up to 1 hour a day, only on Saturdays and Sundays between 08:00 and 18:00.',
    },
    boards: {
      title: 'Snake leaderboards for every speed',
      lead: 'Log in and your score is uploaded after each game. Slow, Medium and Fast are ranked separately, so you are compared with people playing at the same pace.',
      gridCaption: 'Six leaderboards: three speeds, each with two time ranges',
      gridCorner: 'Speed',
      periods: ['All-time', 'This week'],
      speeds: ['Slow', 'Medium', 'Fast'],
      cell: 'Top 100',
      points: ['Anyone can view the leaderboards, logged in or not.', 'Nicknames are masked on the boards.'],
      accountTitle: 'The optional account',
      account: [
        'Sign up with a username and password. No email or phone number is required.',
        'Registration also asks for a nickname, date of birth and gender.',
        'You can later edit your nickname and gender, change your password or log out.',
        'You can delete your account inside the app at any time.',
      ],
      caption: 'The leaderboard screen, with a tab for each speed.',
    },
    gallery: { title: 'Screenshots', lead: 'Official App Store screenshots. The in-game interface is in Simplified Chinese.' },
    shots: {
      home: { alt: 'Retro Pixel Snake home screen in Chinese with a speed selector, a start button and the local high score', caption: 'Home: choose Slow (慢), Medium (中) or Fast (快), then tap 开始游戏 to start.' },
      game: { alt: 'Pixel snake moving across a cream game board on iPhone', caption: 'In play: steer the snake by swiping.' },
      leaderboard: { alt: 'Leaderboard screen in Chinese with tabs for the three speeds', caption: 'Leaderboards (排行榜): one set for each speed.' },
      login: { alt: 'Login screen in Chinese for the optional game account', caption: 'Login (登录): optional, for uploading scores.' },
    },
    compare: {
      title: 'Retro Pixel Snake vs. Cluttered Snake Game Clones',
      lead: 'Snake games vary a lot. This is what Retro Pixel Snake does, next to patterns you may meet in busier takes on the genre.',
      caption: 'Feature comparison',
      columns: ['Feature', 'Retro Pixel Snake', 'Cluttered clones'],
      rows: [
        ['Controls', 'Swipe in four directions', 'May add on-screen joysticks, boosts or extra buttons'],
        ['Speed options', 'Slow, Medium or Fast, chosen before a run', 'Often one preset pace, or a pace that changes on its own'],
        ['Playing without an account', 'Yes, within the signed-out hours', 'Varies; some may ask you to sign in first'],
        ['High score storage', 'Saved on the device, even without login', 'May depend on an account'],
        ['Leaderboards', 'All-time and weekly top 100 for each speed', 'Often one combined ranking, or none'],
        ['Account sign-up', 'Optional; username and password, no email or phone', 'May require an email, phone number or social login'],
      ],
      note: 'The right-hand column describes general patterns, not any specific app.',
    },
    details: {
      title: 'Game details',
      rows: [
        ['App Store name', OFFICIAL_NAME],
        ['Price', 'Free'],
        ['Device', 'iPhone, iOS 17.0 or later'],
        ['Size', '1.3 MB'],
        ['Age rating', '4+'],
        ['In-game language', 'Simplified Chinese only'],
        ['Version', '1.0, released December 22, 2026'],
        ['Category', 'Action, Casual'],
        ['Minor mode', 'Under 18 or not logged in: up to 1 hour a day, Saturday and Sunday, 08:00–18:00'],
        ['Developer', 'junbaby (Qing Ke)'],
      ],
    },
    faqTitle: 'Frequently asked questions',
    faqMore: 'More help on the support page',
    faq: [
      { q: 'How do you control the snake?', a: 'Swipe up, down, left or right on the screen to change direction. Food makes the snake longer and adds points. Hitting a wall or the snake’s own body ends the game. A pause button lets you stop and continue.' },
      { q: 'What speeds does Retro Pixel Snake have?', a: 'There are three: Slow, Medium and Fast. Slow is selected by default on the home screen, and each speed has its own leaderboards.' },
      { q: 'Is this an offline snake game with no login?', a: 'No login is needed: you can play without an account, and your highest score is saved on your iPhone. The App Store description does not say whether the game works without an internet connection. Signed-out play is limited to certain weekend hours.' },
      { q: 'How do the leaderboards work?', a: 'When you are logged in, your score is uploaded after each game. Slow, Medium and Fast each have an all-time board and a weekly board, and every board shows the top 100 players with masked nicknames.' },
      { q: 'Do I need an email or phone number to create an account?', a: 'No. You register with a username and password, and fill in a nickname, date of birth and gender. You can delete the account inside the app at any time.' },
      { q: 'Can I see the leaderboards without logging in?', a: 'Yes. Anyone can view the leaderboards. You only need to log in to upload your own scores.' },
      { q: 'Are there limits on when I can play?', a: 'Yes, for some players. Those under 18, and anyone who is not logged in, can play for up to 1 hour a day, only on Saturdays and Sundays between 08:00 and 18:00.' },
      { q: 'Is it free, and is it available in English?', a: 'It is free on the App Store and requires an iPhone with iOS 17.0 or later. The in-game interface is in Simplified Chinese only. The App Store name is 像素贪吃蛇：经典街机, and Retro Pixel Snake is a descriptive English name used on this page.' },
      { q: 'Where can I find the privacy policy and support?', a: 'The privacy policy is at snake.fuxiword.com/privacy.html and the support page is at snake.fuxiword.com/support.html. Both are also linked at the bottom of this page.' },
    ],
    final: { title: 'Ready for another run?', body: 'Look for 像素贪吃蛇：经典街机 on the App Store. It is free, 1.3 MB, and runs on iPhone with iOS 17.0 or later.' },
    madeBy: 'Made by',
    updated: 'Updated',
    footerNav: 'Footer',
    privacy: 'Privacy Policy',
    support: 'Support',
    genre: ['Action', 'Casual', 'Snake'],
  },
  zh: {
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    title: '像素贪吃蛇：经典街机｜免登录、三档速度的 iPhone 贪吃蛇',
    description: '像素贪吃蛇 iOS 版，免费的经典街机贪吃蛇手游。上下左右滑动控制方向，慢、中、快三档速度可选；不登录也能玩，最高分保存在本机，登录后可上传分数参与总榜和本周榜。',
    ogImageAlt: '像素贪吃蛇：经典街机，iPhone 上的经典像素贪吃蛇游戏',
    brand: OFFICIAL_NAME,
    skip: '跳到正文',
    navLabel: '页面导航',
    back: 'JumpFDE',
    switchText: 'EN',
    switchLabel: 'Switch to English',
    eyebrow: 'iPhone · 4+ · 免费 · 不登录也能玩',
    officialLabel: '英文名',
    pitch: '熟悉的街机贪吃蛇，回到 iPhone 上。滑动转向，吃到食物就变长，别撞墙，也别撞到自己。三档速度可选，不登录也会在本机保存最高分；想和别人比一比，再注册账号上排行榜。',
    heroNote: '未登录时，每天最多玩 1 小时，仅限周六、周日 08:00 至 18:00。',
    ctaStore: '前往 App Store 下载',
    ctaMore: '看看怎么玩',
    pillsLabel: '游戏特点',
    pills: ['滑动操控', '慢、中、快三档', '最高分存本机', '前 100 名排行榜'],
    answer: {
      title: '像素贪吃蛇是什么游戏？',
      body: [
        '《像素贪吃蛇：经典街机》是一款免费的 iPhone 经典贪吃蛇游戏，由 junbaby（Qing Ke）开发，2026 年 12 月 22 日上架 App Store。',
        '玩家滑动屏幕控制像素小蛇，有慢、中、快三档速度，撞到墙壁或自己时游戏结束。',
        '不登录也能玩，最高分保存在本机；注册账号并登录后，每局分数会上传，参与总榜和本周榜的前 100 名排行。',
      ],
    },
    play: {
      title: '经典玩法，滑动就能上手',
      lead: '玩过贪吃蛇，就会玩这一款。一块场地，一条小蛇，目标是超过自己上一次的分数。',
      rules: [
        { title: '滑动转向', body: '在屏幕上向上、下、左、右滑动，改变小蛇的方向。' },
        { title: '吃食物变长', body: '每吃到一个食物，小蛇就会变长，分数也会增加。' },
        { title: '别撞墙，别撞自己', body: '撞到墙壁或自己的身体，这一局就结束。' },
        { title: '随时暂停', body: '点击暂停按钮暂停，再点开始键继续。' },
      ],
      speedsTitle: '三档速度',
      speedsBody: '开局前在首页选择速度，每档速度都有各自的排行榜。',
      speeds: [
        { name: '慢', note: '首页默认选中' },
        { name: '中', note: '节奏加快一档' },
        { name: '快', note: '三档中最快' },
      ],
      caption: '游戏进行中，像素小蛇在米色场地上移动。',
    },
    login: {
      title: '免登录，打开就能玩',
      lead: '打开游戏，选好速度就可以开始。没有账号，历史最高分也会保存在你的 iPhone 上。',
      items: [
        { title: '休息几分钟', body: '规则几秒钟就能看懂，小蛇撞上了，一局也就结束了。' },
        { title: '排队等候', body: '转向只靠滑动。轮到你了就先暂停，忙完再继续。' },
        { title: '乘车路上', body: '坐车时可以先从慢速玩起，转弯顺手了再换更快的一档。' },
      ],
      hoursTitle: '未登录时的可玩时间',
      hoursBody: '游戏设有未成年模式：未满 18 岁的用户和未登录用户，一天最多玩 1 小时，且只能在周六、周日 08:00 至 18:00 游玩。',
    },
    boards: {
      title: '三档速度，各有排行榜',
      lead: '登录后，每局结束都会上传分数。慢、中、快分开排名，和你比较的都是同一档速度的玩家。',
      gridCaption: '共六个榜单：三档速度，每档两种时间范围',
      gridCorner: '速度',
      periods: ['总榜', '本周榜'],
      speeds: ['慢', '中', '快'],
      cell: '前 100 名',
      points: ['不登录也可以查看排行榜。', '排行榜上的昵称会脱敏显示。'],
      accountTitle: '账号可选，不强制注册',
      account: [
        '使用账号和密码注册，不需要邮箱或手机号。',
        '注册时还需要填写昵称、出生日期和性别。',
        '之后可以编辑昵称和性别、修改密码或退出登录。',
        '可以随时在 App 内注销账号。',
      ],
      caption: '排行榜页面，可按速度切换。',
    },
    gallery: { title: '游戏截图', lead: '以下均为 App Store 官方截图。' },
    shots: {
      home: { alt: '像素贪吃蛇首页，显示慢、中、快速度选项、开始游戏按钮和本机最高分', caption: '首页：选好速度，点“开始游戏”。' },
      game: { alt: '像素贪吃蛇游戏画面，像素小蛇在米色场地上移动', caption: '游戏中：滑动屏幕控制方向。' },
      leaderboard: { alt: '像素贪吃蛇排行榜页面，带有三档速度的切换标签', caption: '排行榜：三档速度分开排名。' },
      login: { alt: '像素贪吃蛇的账号登录页面', caption: '登录：可选，用于上传分数。' },
    },
    compare: {
      title: '像素贪吃蛇与花哨的贪吃蛇仿制游戏对比',
      lead: '贪吃蛇游戏的做法差别很大。下表左侧是像素贪吃蛇的实际功能，右侧是一些较繁杂的同类游戏可能出现的情况。',
      caption: '功能对比',
      columns: ['对比项', '像素贪吃蛇', '较繁杂的同类游戏'],
      rows: [
        ['操控方式', '上下左右滑动', '可能加入虚拟摇杆、加速键等更多按钮'],
        ['速度选择', '开局前可选慢、中、快', '往往只有一种固定节奏，或速度自动变化'],
        ['不注册能否游玩', '可以，需在未登录可玩时段内', '各不相同，有的可能要求先登录'],
        ['最高分保存', '保存在本机，不登录也有', '可能需要依赖账号'],
        ['排行榜', '每档速度都有总榜和本周榜，显示前 100 名', '往往只有一个混合榜单，或没有榜单'],
        ['注册要求', '可选注册，只用账号和密码，不需要邮箱或手机号', '可能需要邮箱、手机号或第三方账号'],
      ],
      note: '右侧一栏描述的是常见情况，并不针对某一款具体游戏。',
    },
    details: {
      title: '游戏信息',
      rows: [
        ['App Store 名称', OFFICIAL_NAME],
        ['价格', '免费'],
        ['设备要求', 'iPhone，iOS 17.0 或更高版本'],
        ['大小', '1.3 MB'],
        ['年龄分级', '4+'],
        ['游戏语言', '简体中文'],
        ['版本', '1.0，2026 年 12 月 22 日发布'],
        ['类别', '动作、休闲'],
        ['未成年模式', '未满 18 岁或未登录：一天最多 1 小时，仅限周六、周日 08:00 至 18:00'],
        ['开发者', 'junbaby（Qing Ke）'],
      ],
    },
    faqTitle: '常见问题',
    faqMore: '前往支持页面了解更多',
    faq: [
      { q: '像素贪吃蛇怎么操作？', a: '在屏幕上向上、下、左、右滑动即可改变方向。吃到食物后小蛇会变长并加分，撞到墙壁或自己时游戏结束。中途可以点击暂停按钮，再点开始键继续。' },
      { q: '有哪几档速度？', a: '有慢、中、快三档，首页默认选中“慢”。每档速度都有各自的排行榜。' },
      { q: '这是免登录的单机贪吃蛇吗？', a: '不登录就可以直接玩，历史最高分保存在本机。App Store 介绍没有说明游戏能否在断网时使用。另外，未登录用户只能在周末的指定时段游玩。' },
      { q: '排行榜是怎么计算的？', a: '登录后，每局结束会上传分数。慢、中、快各有总榜和本周榜，每个榜单显示前 100 名，昵称会脱敏显示。' },
      { q: '注册账号需要邮箱或手机号吗？', a: '不需要。注册使用账号和密码，并填写昵称、出生日期和性别。之后可以随时在 App 内注销账号。' },
      { q: '不登录能看排行榜吗？', a: '可以。未登录也能查看排行榜，只有上传自己的分数时才需要登录。' },
      { q: '游玩时间有限制吗？', a: '部分用户有限制。未满 18 岁的用户和未登录用户，一天最多玩 1 小时，且只能在周六、周日 08:00 至 18:00 游玩。' },
      { q: '游戏收费吗？支持哪些设备和语言？', a: '游戏可在 App Store 免费下载，大小为 1.3 MB，需要 iOS 17.0 或更高版本的 iPhone。游戏界面为简体中文。' },
      { q: '在哪里查看隐私政策和联系支持？', a: '隐私政策见 snake.fuxiword.com/privacy.html，支持页面见 snake.fuxiword.com/support.html。本页底部也有这两个链接。' },
    ],
    final: { title: '再来一局？', body: '在 App Store 免费下载《像素贪吃蛇：经典街机》，大小 1.3 MB，支持 iOS 17.0 或更高版本的 iPhone。' },
    madeBy: '开发者：',
    updated: '更新于',
    footerNav: '页脚导航',
    privacy: '隐私政策',
    support: '技术支持',
    genre: ['动作', '休闲', '贪吃蛇'],
  },
};

/** Structured data for one locale; facts match the visible page copy. */
export function snakeJsonLd(locale: Locale) {
  const c = snakeCopy[locale];
  const url = SITE_URL + snakePath(locale);
  const developer = { '@type': 'Person', '@id': `${url}#developer`, name: 'junbaby', alternateName: 'Qing Ke' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: c.title,
        description: c.description,
        inLanguage: c.htmlLang,
        dateModified: SNAKE_UPDATED,
        isPartOf: { '@type': 'WebSite', name: 'JumpFDE', url: `${SITE_URL}/` },
        primaryImageOfPage: { '@type': 'ImageObject', url: SITE_URL + OG_IMAGE, width: 1200, height: 630 },
        mainEntity: { '@id': `${url}#app` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        author: { '@id': developer['@id'] },
      },
      {
        '@type': ['MobileApplication', 'VideoGame'],
        '@id': `${url}#app`,
        name: OFFICIAL_NAME,
        alternateName: ENGLISH_NAME,
        description: c.answer.body.join(locale === 'zh' ? '' : ' '),
        url,
        sameAs: 'https://apps.apple.com/us/app/%E5%83%8F%E7%B4%A0%E8%B4%AA%E5%90%83%E8%9B%87-%E7%BB%8F%E5%85%B8%E8%A1%97%E6%9C%BA/id6850587003',
        downloadUrl: APP_STORE_URL,
        installUrl: APP_STORE_URL,
        image: SITE_URL + ICON,
        screenshot: SHOT_KEYS.map((k) => SITE_URL + shotSrc(k)),
        genre: c.genre,
        applicationCategory: 'GameApplication',
        operatingSystem: 'iOS 17.0 or later',
        gamePlatform: 'iPhone',
        softwareVersion: SNAKE_VERSION,
        datePublished: SNAKE_RELEASED,
        fileSize: '1.3 MB',
        contentRating: '4+',
        isAccessibleForFree: true,
        inLanguage: 'zh-Hans',
        featureList: c.pills,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: APP_STORE_URL },
        author: developer,
        creator: { '@id': developer['@id'] },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'JumpFDE', item: SITE_URL + (locale === 'zh' ? '/zh/' : '/') },
          { '@type': 'ListItem', position: 2, name: c.brand, item: url },
        ],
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
    ],
  };
}

/** Section for /llms.txt. */
export function snakeLlmsSection(): string[] {
  const { en, zh } = snakeCopy;
  return [
    `## ${ENGLISH_NAME} / ${OFFICIAL_NAME} (iPhone game)`, '',
    `- [${en.title}](${SITE_URL}${snakePath('en')}): ${en.description}`,
    `- [${zh.title}](${SITE_URL}${snakePath('zh')}): ${zh.description}`,
    `- Name: the App Store name is ${OFFICIAL_NAME}; "${ENGLISH_NAME}" is a descriptive English name.`,
    '- Facts: swipe controls; Slow (default), Medium and Fast speeds; playable without login with the high score saved on the device; optional username/password account (no email or phone) uploads scores to all-time and weekly top-100 leaderboards for each speed; leaderboards viewable without login.',
    '- Minor mode: players under 18 and players who are not logged in can play up to 1 hour a day, only on Saturday and Sunday, 08:00-18:00.',
    '- Requirements: free; iPhone with iOS 17.0 or later; 1.3 MB; Simplified Chinese interface only; rated 4+; developer junbaby (Qing Ke).',
    `- App Store: ${APP_STORE_URL}`,
    `- Privacy: ${PRIVACY_URL} | Support: ${SUPPORT_URL}`, '',
  ];
}
