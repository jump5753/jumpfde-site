// Single source of truth for The Sleepless Inn landing pages (EN + ZH):
// visible copy, FAQ and JSON-LD all read from here.
// Facts come from the US App Store listing (en + zh-Hans), checked on INN_UPDATED.
import { SITE_URL, type Locale } from '../lib/site';

export const INN_UPDATED = '2026-12-31';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6853038549';
export const PRIVACY_URL = 'https://sleepless-inn.sleeplessinn.workers.dev/privacy/';
export const SUPPORT_URL = 'https://sleepless-inn.sleeplessinn.workers.dev/support/';

const MEDIA = '/media/sleepless-inn';
export const ICON = `${MEDIA}/sleepless-inn-icon.png`;
export const OG_IMAGE = `${MEDIA}/og-sleepless-inn.jpg`;
/** Every screenshot is a 900×1955 iPhone capture. */
export const SHOT = { width: 900, height: 1955 };

export const innPath = (locale: Locale) => (locale === 'zh' ? '/zh/cozy-bedtime-game/' : '/cozy-bedtime-game/');

export const SHOT_KEYS = ['inn', 'cat-nap', 'rain', 'mochi', 'games'] as const;
export type ShotKey = (typeof SHOT_KEYS)[number];
export const shotSrc = (locale: Locale, key: ShotKey) => `${MEDIA}/sleepless-inn-${locale}-${key}.jpg`;

/** Fade-out timer options, in minutes. */
export const FADE_MINUTES = [15, 30, 60];

interface Item { title: string; body: string }
interface Copy {
  htmlLang: string;
  ogLocale: string;
  brand: string;
  title: string;
  description: string;
  ogImageAlt: string;
  /** JSON-LD only. */
  requirements: string;
  genre: string[];
  skip: string;
  navLabel: string;
  back: string;
  switchText: string;
  switchLabel: string;
  eyebrow: string;
  subtitle: string;
  ctaStore: string;
  ctaNote: string;
  pills: string[];
  pillsLabel: string;
  answer: { title: string; body: string[]; facts: [string, string][] };
  room: {
    title: string; lead: string;
    groups: { title: string; points: string[] }[];
    todoTitle: string; todo: Item[];
  };
  games: { title: string; lead: string; items: Item[]; note: string };
  sounds: {
    title: string; lead: string;
    choicesTitle: string; choices: string[];
    fadeTitle: string; fadeBody: string; fadeUnit: string;
    points: Item[];
  };
  visit: { title: string; lead: string; rulesTitle: string; rules: string[]; note: string };
  gallery: { title: string; lead: string };
  shots: Record<ShotKey, { alt: string; caption: string }>;
  compare: {
    title: string; lead: string; caption: string;
    /** Column headers: feature, this game, the generic category. */
    columns: [string, string, string];
    rows: [string, string, string][];
    note: string;
  };
  faqTitle: string;
  faqMore: string;
  /** Plain strings, rendered 1:1 as the visible FAQ and as FAQPage JSON-LD. */
  faq: { q: string; a: string }[];
  final: { title: string; body: string };
  disclaimer: string;
  madeBy: string;
  updated: string;
  support: string;
  privacy: string;
  footerNav: string;
}

export const innCopy: Record<Locale, Copy> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    brand: 'The Sleepless Inn',
    title: 'The Sleepless Inn | Cozy Bedtime 3D Game for iOS, No Ads',
    description: 'A cozy bedtime game for iPhone: a snowy 3D inn, a golden cat named Mochi, four small puzzles and lock-screen rain sounds. Free, no ads, offline solo play.',
    ogImageAlt: 'The Sleepless Inn, a quiet 3D bedtime game for iPhone set in a snowy inn at night',
    requirements: 'Requires iPhone with iOS 17.0 or later',
    genre: ['Simulation', 'Casual'],
    skip: 'Skip to content',
    navLabel: 'Site',
    back: 'JumpFDE',
    switchText: '中文',
    switchLabel: '切换到中文版',
    eyebrow: 'iPhone · 13+ · Offline solo play · No ads',
    subtitle: 'A quiet 3D game for nights when you’re still awake. Nothing in your room hurries you, and there’s nothing you have to win. Play it lying down, with one hand.',
    ctaStore: 'Download on the App Store',
    ctaNote: 'Free · 21.1 MB · iOS 17.0 or later',
    pills: ['No Ads', 'No Tracking', 'Offline Solo Play', 'Lock-Screen Rain & Snow Sounds'],
    pillsLabel: 'Key facts',
    answer: {
      title: 'What is The Sleepless Inn?',
      body: [
        'The Sleepless Inn is a free, cozy bedtime game for iPhone, made for people who are still awake and want something quiet to do. You stay in a 3D room at a snowy inn, look after a cat named Mochi, make tea, play four small puzzle games and listen to rain or snow.',
        'Playing alone works offline with no sign-in, no ads and no tracking. It is rated 13+ and needs iOS 17.0 or later. It is a game, not a medical or sleep treatment app.',
      ],
      facts: [
        ['Platform', 'iPhone only, iOS 17.0 or later'],
        ['Price', 'Free'],
        ['Age rating', '13+'],
        ['Size', '21.1 MB'],
        ['Languages', 'English, Simplified Chinese'],
        ['Developer', 'junbaby (Qing Ke)'],
      ],
    },
    room: {
      title: 'Your room, and a golden cat called Mochi',
      lead: 'It’s late, it’s snowing, and the inn still has a room for you. Set it up the way you like, then let the cat settle on you.',
      groups: [
        {
          title: 'A room that remembers you',
          points: [
            'Fold the sofa flat, pull up a wool blanket and look out at the snow.',
            'Set the lamp and the curtains the way you like them.',
            'See through your own eyes and look up at the skylight.',
            'Come back to the same lamp, the same bookmark and the tea you didn’t finish.',
          ],
        },
        {
          title: 'Mochi grows up over many nights',
          points: [
            'Give treats, stroke, hold and lull Mochi to sleep.',
            'Watch a kitten grow into a big golden cat.',
            'Lie down, and Mochi may come and sleep on you.',
          ],
        },
      ],
      todoTitle: 'Small things to do before bed',
      todo: [
        { title: 'Make tea', body: 'Chamomile, osmanthus or lavender. Watch the color spread.' },
        { title: 'Water a camellia', body: 'Once a night. It takes about ten nights to reach full bloom.' },
        { title: 'Read something short', body: 'Ten pieces, from old books and from the inn itself.' },
        { title: 'Leave yourself a note', body: 'Write or draw one a night, just for you.' },
        { title: 'Soak in the hot spring', body: 'Sit in the warm water while snow falls.' },
      ],
    },
    games: {
      title: 'Four relaxing mini-games before bed',
      lead: 'Still awake? Tap Games in your room and pick one of four. Put it down whenever you like.',
      items: [
        { title: 'Find & tidy', body: 'Find what the crates ask for in a cluttered room.' },
        { title: 'Cat rooms', body: 'A small logic puzzle, one cat to a room.' },
        { title: 'Pour the colors', body: 'Sort the colors, bottle by bottle.' },
        { title: 'Mahjong pairs', body: 'Match tiles on a wooden table while Mochi sleeps beside them.' },
      ],
      note: 'All four are inside the inn. You open them from your room.',
    },
    sounds: {
      title: 'Rain and snowstorm sounds that play on after you lock your phone',
      lead: 'The sound is steady and white-noise-like, with no music and no voices. Choose one yourself, or match it to tonight’s weather in the game.',
      choicesTitle: 'Four sounds to choose from',
      choices: ['Light rain', 'Heavy rain', 'A snowstorm', 'Soft wind'],
      fadeTitle: 'Set it to fade out',
      fadeBody: 'Pick a length and the sound fades away at the end of it.',
      fadeUnit: 'min',
      points: [
        { title: 'Softer indoors', body: 'The weather is quieter inside, and softer still with the curtains drawn.' },
        { title: 'Small sounds up close', body: 'Hear Mochi purr and the tea pour.' },
        { title: 'A different night each time', body: 'Light snow, heavy snow, soft rain, hard rain, or a clear sky with stars.' },
      ],
    },
    visit: {
      title: 'If you’d like company, let one other guest in',
      lead: 'Visits are optional. Open your door, or knock on a lit window, and the person inside decides whether to let you in. Sit together, type a few words, or say nothing at all.',
      rulesTitle: 'How visits work',
      rules: [
        'Only for adults aged 18 or older, with Sign in with Apple',
        'Nobody enters unless the person inside agrees',
        'A room never holds more than two people',
        'No public chat and no random matching',
        'No photos and no voice',
        'Leave, report someone, or choose never to meet them again at any time',
      ],
      note: 'Prefer to be alone? Solo play needs no sign-in.',
    },
    gallery: {
      title: 'A look inside the inn',
      lead: 'Official App Store screenshots from the iPhone game.',
    },
    shots: {
      inn: { alt: 'The snowy inn at night in The Sleepless Inn, with a lantern glowing outside', caption: 'The inn at night, in the snow' },
      'cat-nap': { alt: 'Lying under a wool blanket in the inn room with the cat resting on top', caption: 'Under the wool blanket, with the cat' },
      rain: { alt: 'Rain running down the window of the inn room, with books nearby', caption: 'Rain on the window' },
      mochi: { alt: 'Holding Mochi, the golden cat, inside the inn', caption: 'Holding Mochi' },
      games: { alt: 'The Games menu in The Sleepless Inn showing four bedtime mini-games', caption: 'Four games before bed' },
    },
    compare: {
      title: 'The Sleepless Inn vs. Typical Noisy Mobile Games & Subscription Sleep Apps',
      lead: 'If you want a relaxing game before bed on iPhone, these are the differences worth checking.',
      caption: 'General comparison by category. Individual apps vary.',
      columns: ['What to check', 'The Sleepless Inn', 'Typical noisy games and sleep apps'],
      rows: [
        ['Ads', 'No ads', 'Free games often show banner or video ads'],
        ['Cost model', 'Free on the App Store', 'Sleep apps often ask for a subscription; games may push purchases'],
        ['Pressure to win', 'Nothing in your room hurries you, and there’s nothing you have to win', 'Games often use countdowns, lives or streaks'],
        ['Offline solo play', 'Yes, playing alone works offline', 'May need a connection to play or stream'],
        ['Ambient sound', 'Rain, snowstorm or wind that keeps playing on the lock screen, with a 15, 30 or 60-minute fade-out', 'Games often go silent when locked; sleep apps may offer timers, sometimes in a paid plan'],
        ['Account', 'None for solo play; Sign in with Apple only for visits (18+)', 'May ask you to register first'],
        ['Tracking', 'No tracking', 'May track activity for advertising'],
      ],
      note: 'The right-hand column describes common patterns, not any specific product.',
    },
    faqTitle: 'Questions before you check in',
    faqMore: 'Visit the support page',
    faq: [
      { q: 'What kind of game is The Sleepless Inn?', a: 'It is a quiet 3D simulation game for iPhone, set in a snowy inn at night. You look after your room and a cat named Mochi, make tea, read, play four small puzzle games and listen to rain or snow. There is nothing you have to win.' },
      { q: 'Is The Sleepless Inn free, and does it have ads or tracking?', a: 'It is free on the App Store, with no ads and no tracking. The download is 21.1 MB.' },
      { q: 'Can I play offline and without signing in?', a: 'Yes. Playing alone works offline and needs no sign-in. Sign in with Apple is only needed if you want to visit another guest or let one in.' },
      { q: 'Do the rain and snow sounds keep playing when my iPhone is locked?', a: 'Yes. Light rain, heavy rain, a snowstorm or a soft wind keeps playing after you lock your phone. You can set the sound to fade out after 15, 30 or 60 minutes. There is no music and there are no voices.' },
      { q: 'What are the four bedtime mini-games?', a: 'They are Find & tidy (find what the crates ask for in a cluttered room), Cat rooms (a small logic puzzle, one cat to a room), Pour the colors (sort colors bottle by bottle) and Mahjong pairs (match tiles on a wooden table). You can put any of them down whenever you like.' },
      { q: 'Who is Mochi?', a: 'Mochi is the cat who lives in your room. You can give treats, stroke, hold and lull Mochi to sleep. Over many nights the kitten grows into a big golden cat, and when you lie down, Mochi may come and sleep on you.' },
      { q: 'How do two-person visits work?', a: 'Visits are only for adults aged 18 or older and need Sign in with Apple. You open your door or knock on a lit window, and the person inside decides whether to let you in. A room holds two people at most. There is no public chat, random matching, photo sharing or voice, and you can leave, report someone or choose never to meet them again at any time.' },
      { q: 'What is the age rating, and which devices are supported?', a: 'The App Store rates it 13+, and the listing notes messaging and chat and user-generated content. It is only for iPhone, needs iOS 17.0 or later, and is available in English and Simplified Chinese.' },
      { q: 'Is The Sleepless Inn a treatment for insomnia?', a: 'No. The Sleepless Inn is a game. It is not a medical or sleep treatment app.' },
    ],
    final: {
      title: 'There’s still a room for you tonight',
      body: 'Rain on the roof, wind in the snow. Make tea, lie back under a wool blanket, and let the cat settle on you.',
    },
    disclaimer: 'The Sleepless Inn is a game. It isn’t a medical or sleep treatment app.',
    madeBy: 'Made by',
    updated: 'Updated',
    support: 'Support',
    privacy: 'Privacy Policy',
    footerNav: 'Footer',
  },
  zh: {
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    brand: '失眠旅馆',
    title: '失眠旅馆 - 睡前治愈系游戏 iOS｜雨声、猫咪、无广告',
    description: '《失眠旅馆》是一款安静的 3D 睡前治愈系 iPhone 游戏：雪夜的房间、一只叫年糕的猫、四个睡前小游戏，还有锁屏后接着响的雨声和风雪声。免费，没有广告，一个人玩不用登录，没网也能玩。',
    ogImageAlt: '《失眠旅馆》：雪夜旅馆里的安静 3D 睡前小游戏，仅适用于 iPhone',
    requirements: '需要 iPhone，iOS 17.0 或更高版本',
    genre: ['模拟', '休闲'],
    skip: '跳到正文',
    navLabel: '站点导航',
    back: 'JumpFDE',
    switchText: 'EN',
    switchLabel: 'Switch to English',
    eyebrow: 'iPhone · 13+ · 单人离线可玩 · 无广告',
    subtitle: '一个安静的 3D 小游戏，给还醒着的晚上。房间里没有什么催你，也没有什么非赢不可。躺着，一只手就能玩。',
    ctaStore: '在 App Store 下载',
    ctaNote: '免费 · 21.1 MB · iOS 17.0 或更高版本',
    pills: ['没有广告', '不做跟踪', '单人离线可玩', '锁屏雨声与风雪声'],
    pillsLabel: '主要特点',
    answer: {
      title: '《失眠旅馆》是什么？',
      body: [
        '《失眠旅馆》是一款免费的 iPhone 睡前治愈系游戏，给夜里还醒着、想找点安静事情做的人。你住进雪夜旅馆的一间 3D 房间，照顾一只叫年糕的猫，泡茶、玩四个小游戏，听雨声和风雪声。',
        '一个人玩不用登录，没网也能玩，没有广告，不做跟踪。年龄分级 13+，需要 iOS 17.0 或更高版本。它是一个游戏，不是医疗或治疗睡眠的应用。',
      ],
      facts: [
        ['平台', '仅适用于 iPhone，iOS 17.0 或更高版本'],
        ['价格', '免费'],
        ['年龄分级', '13+'],
        ['大小', '21.1 MB'],
        ['语言', '简体中文、英文'],
        ['开发者', 'junbaby (Qing Ke)'],
      ],
    },
    room: {
      title: '你的房间，和一只叫年糕的猫',
      lead: '夜深了，外面在下雪，旅馆还有一间房给你留着。把房间调成你喜欢的样子，等猫过来趴下。',
      groups: [
        {
          title: '房间记得你',
          points: [
            '把沙发放平，盖上羊毛毯，看窗外的雪。',
            '灯和窗帘，调成你喜欢的样子。',
            '换成自己的眼睛看，抬头就是天窗。',
            '灯的亮度、书签，还有没喝完的那杯茶，下次来都还在。',
          ],
        },
        {
          title: '年糕会慢慢长大',
          points: [
            '喂它、摸它、抱它、哄它睡。',
            '很多个晚上过去，小猫会长成一只大大的金渐层。',
            '你躺下以后，它可能会过来趴在你身上睡。',
          ],
        },
      ],
      todoTitle: '睡前可以做的小事',
      todo: [
        { title: '泡一杯茶', body: '洋甘菊、桂花或薰衣草，看颜色慢慢散开。' },
        { title: '给山茶浇水', body: '每晚浇一次，大约十晚开满。' },
        { title: '读一篇短文', body: '一共十篇，有老书里的，也有旅馆自己的（书是英文的）。' },
        { title: '留一张便签', body: '每晚写或画一张，只给自己看。' },
        { title: '泡温泉', body: '下雪的时候，去热水里坐一会儿。' },
      ],
    },
    games: {
      title: '四个睡前小游戏，随时可以放下',
      lead: '还睡不着？在房间里点“小游戏”，四个里挑一个。',
      items: [
        { title: '找东西', body: '照着图标，把一屋子东西找齐。' },
        { title: '猫咪住店', body: '想一想，每间房住哪只猫。' },
        { title: '倒茶', body: '把同一种颜色倒到一起。' },
        { title: '麻将配对', body: '在木桌上两张两张收牌，年糕趴在旁边睡觉。' },
      ],
      note: '四个小游戏都在旅馆里，从房间就能打开。',
    },
    sounds: {
      title: '雨声和风雪声，锁屏以后接着响',
      lead: '声音像白噪音一样平稳，没有音乐，也没有人说话。可以自己选，也可以跟着游戏里当晚的天气。',
      choicesTitle: '四种声音，自己选',
      choices: ['小雨', '大雨', '风雪', '轻风'],
      fadeTitle: '定个时间，慢慢变小',
      fadeBody: '选好时长，到时间声音会慢慢变小再停。',
      fadeUnit: '分钟',
      points: [
        { title: '屋里更轻', body: '进了屋，声音会闷一些，拉上窗帘更轻。' },
        { title: '近处的小声音', body: '还有年糕的呼噜声，和倒茶的水声。' },
        { title: '每晚不一样', body: '小雪、大雪、小雨、大雨，或者雪停了，看得见星星。' },
      ],
    },
    visit: {
      title: '想有人陪的时候，让一位客人进来',
      lead: '串门是可选的。开着门等人，或者看到谁的房间还亮着，去敲敲门。坐在一起，打几个字，不说话也行。',
      rulesTitle: '串门的规矩',
      rules: [
        '只开放给年满 18 岁的成年人，要通过 Apple 登录',
        '里面的人同意，你才能进去',
        '一间房最多两个人',
        '没有公共聊天，没有随机匹配',
        '不能发照片和语音',
        '随时可以离开、举报，或者选择不再遇见',
      ],
      note: '只想一个人待着也可以，单人玩不用登录。',
    },
    gallery: {
      title: '进旅馆看看',
      lead: '以下是 App Store 上的官方 iPhone 截图。',
    },
    shots: {
      inn: { alt: '《失眠旅馆》雪夜里的旅馆外景，门外亮着一盏灯笼', caption: '雪夜里的旅馆' },
      'cat-nap': { alt: '在旅馆房间里盖着羊毛毯躺下，猫趴在身上', caption: '盖着羊毛毯，和猫一起躺着' },
      rain: { alt: '雨水落在旅馆房间的窗上，旁边放着书', caption: '窗上的雨' },
      mochi: { alt: '在旅馆里抱着金渐层猫咪年糕', caption: '抱着年糕' },
      games: { alt: '《失眠旅馆》的小游戏菜单，列出四个睡前小游戏', caption: '四个睡前小游戏' },
    },
    compare: {
      title: '《失眠旅馆》与常见的吵闹手游、订阅制助眠应用对比',
      lead: '如果你在找能在睡前放松的 3D 单机游戏，可以先看这几点。',
      caption: '按类别做的一般性对比，具体应用各有不同。',
      columns: ['对比项', '失眠旅馆', '常见的吵闹手游和助眠应用'],
      rows: [
        ['广告', '没有广告', '免费手游常有横幅或视频广告'],
        ['收费方式', 'App Store 免费', '助眠应用常要订阅，手游可能推销内购'],
        ['输赢压力', '房间里没有什么催你，也没有什么非赢不可', '手游常有倒计时、体力或连续签到'],
        ['单人离线', '可以，一个人玩没网也行', '可能需要联网才能玩或播放'],
        ['环境声', '雨声、风雪声或轻风，锁屏后接着响，可定 15、30 或 60 分钟慢慢停', '手游锁屏后常会静音；助眠应用可能有定时，有时需要付费'],
        ['账号', '单人玩不用登录；只有串门要通过 Apple 登录（18 岁以上）', '可能要先注册'],
        ['跟踪', '不做跟踪', '可能为广告跟踪使用行为'],
      ],
      note: '右栏说的是常见情况，不针对任何具体产品。',
    },
    faqTitle: '入住前的常见问题',
    faqMore: '前往技术支持页面',
    faq: [
      { q: '《失眠旅馆》是什么类型的游戏？', a: '它是一个安静的 3D 模拟小游戏，仅适用于 iPhone，故事发生在雪夜的旅馆里。你可以布置房间、照顾猫咪年糕、泡茶、读短文、玩四个小游戏，听雨声和风雪声。没有什么非赢不可。' },
      { q: '《失眠旅馆》免费吗？有广告或跟踪吗？', a: '可以在 App Store 免费下载，大小为 21.1 MB。没有广告，也不做跟踪。' },
      { q: '没网、不登录也能玩吗？', a: '能。一个人玩不用登录，没网也能玩。只有想去别人房间串门，或者让别人进来时，才需要通过 Apple 登录。' },
      { q: '锁屏以后雨声和风雪声还会响吗？能定时吗？', a: '会接着响。可以选小雨、大雨、风雪或轻风，也可以定 15、30 或 60 分钟，到时间慢慢变小再停。声音像白噪音一样平稳，没有音乐，也没有人说话。' },
      { q: '四个睡前小游戏分别是什么？', a: '找东西：照着图标，把一屋子东西找齐。猫咪住店：想一想，每间房住哪只猫。倒茶：把同一种颜色倒到一起。麻将配对：在木桌上两张两张收牌。每一个都可以随时放下。' },
      { q: '年糕是谁？', a: '年糕是住在你房间里的猫。你可以喂它、摸它、抱它、哄它睡。很多个晚上过去，小猫会长成一只大大的金渐层。你躺下以后，它可能会过来趴在你身上睡。' },
      { q: '双人串门有什么要求？', a: '只开放给年满 18 岁的成年人，要通过 Apple 登录。里面的人同意，你才能进去，一间房最多两个人。没有公共聊天，没有随机匹配，不能发照片和语音。随时可以离开、举报，或者选择不再遇见。' },
      { q: '年龄分级是多少？支持哪些设备？', a: 'App Store 年龄分级为 13+，页面注明含有消息与聊天功能和用户生成内容。仅适用于 iPhone，需要 iOS 17.0 或更高版本，支持简体中文和英文。' },
      { q: '它能治疗失眠吗？', a: '不能。《失眠旅馆》是一个游戏，不是医疗或治疗睡眠的应用。如果你在找无广告、能离线玩的助眠白噪音游戏，它有平稳的雨声和风雪声，但不承诺改善睡眠。' },
    ],
    final: {
      title: '今晚还有一间房，给你留着',
      body: '屋顶有雨声，雪里有风。泡杯茶，盖上羊毛毯躺下，等猫过来趴在你身上。',
    },
    disclaimer: '《失眠旅馆》是一个游戏，不是医疗或治疗睡眠的应用。',
    madeBy: '开发者：',
    updated: '更新于',
    support: '技术支持',
    privacy: '隐私政策',
    footerNav: '页脚导航',
  },
};

/** Structured data for one locale; facts match the visible page copy. */
export function innJsonLd(locale: Locale) {
  const c = innCopy[locale];
  const url = SITE_URL + innPath(locale);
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
        dateModified: INN_UPDATED,
        isPartOf: { '@type': 'WebSite', name: 'JumpFDE', url: `${SITE_URL}/` },
        primaryImageOfPage: { '@type': 'ImageObject', url: SITE_URL + OG_IMAGE, width: 1200, height: 630 },
        mainEntity: { '@id': `${url}#app` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        author: { '@id': developer['@id'] },
      },
      {
        '@type': ['MobileApplication', 'VideoGame'],
        '@id': `${url}#app`,
        name: c.brand,
        alternateName: innCopy[locale === 'zh' ? 'en' : 'zh'].brand,
        description: c.answer.body.join(locale === 'zh' ? '' : ' '),
        url,
        sameAs: 'https://apps.apple.com/us/app/the-sleepless-inn/id6853038549',
        downloadUrl: APP_STORE_URL,
        installUrl: APP_STORE_URL,
        image: SITE_URL + ICON,
        screenshot: SHOT_KEYS.map((k) => SITE_URL + shotSrc(locale, k)),
        genre: c.genre,
        applicationCategory: 'GameApplication',
        operatingSystem: 'iOS 17.0 or later',
        gamePlatform: 'iPhone',
        softwareRequirements: c.requirements,
        fileSize: '21.1 MB',
        contentRating: '13+',
        isAccessibleForFree: true,
        inLanguage: ['en', 'zh-Hans'],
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
export function sleeplessLlmsSection(): string[] {
  const { en, zh } = innCopy;
  return [
    '## The Sleepless Inn / 失眠旅馆 (iPhone game)', '',
    `- [${en.title}](${SITE_URL}${innPath('en')}): ${en.description}`,
    `- [${zh.title}](${SITE_URL}${innPath('zh')}): ${zh.description}`,
    '- Facts: quiet 3D game set in a snowy inn; a cat named Mochi (年糕); four mini-games (Find & tidy, Cat rooms, Pour the colors, Mahjong pairs); solo play works offline with no sign-in; no ads; no tracking.',
    '- Sounds: light rain, heavy rain, snowstorm or soft wind; keeps playing after the phone is locked; fades out after 15, 30 or 60 minutes; no music or voices.',
    '- Optional visits: adults 18+ with Sign in with Apple; the host must agree; two people at most; no public chat, random matching, photos or voice; leave, report or never meet again at any time.',
    '- Price and requirements: free; iPhone only; iOS 17.0 or later; 21.1 MB; English and Simplified Chinese; rated 13+; developer junbaby (Qing Ke).',
    '- It is a game, not a medical or sleep treatment app.',
    `- App Store: ${APP_STORE_URL}`,
    `- Privacy: ${PRIVACY_URL} | Support: ${SUPPORT_URL}`, '',
  ];
}
