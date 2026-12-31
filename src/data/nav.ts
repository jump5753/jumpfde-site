import { localePath, type Locale } from '../lib/site';

export interface NavLinkItem {
  label: string;
  href: string;
  desc?: string;
}

export interface MegaMenuData {
  trigger: string;
  allLabel: string;
  allHref: string;
  audienceHeading: string;
  audiences: NavLinkItem[];
  businessHeading: string;
  businessTypes: NavLinkItem[];
  socialTitle: string;
  socialHref: string;
  socialSubheading: string;
  socialPlatforms: NavLinkItem[];
  generalHeading: string;
  generalItem: NavLinkItem;
  industrialHeading: string;
  industrialItems: NavLinkItem[];
}

export interface ImpactMenuData {
  trigger: string;
  overviewLabel: string;
  overviewHref: string;
  items: NavLinkItem[];
}

export interface SiteNavData {
  services: MegaMenuData;
  capabilities: NavLinkItem;
  cases: NavLinkItem;
  insights: NavLinkItem;
  impact: ImpactMenuData;
  resources: NavLinkItem;
  compare: NavLinkItem;
  games: NavLinkItem;
  ctaLabel: string;
  ctaHref: string;
}

export function getSiteNav(locale: Locale): SiteNavData {
  const lp = (p: string) => localePath(locale, p);
  const zh = locale === 'zh';

  if (zh) {
    return {
      services: {
        trigger: '改造服务',
        allLabel: '全部改造服务',
        allHref: lp('/services/'),
        audienceHeading: '受众',
        audiences: [
          { label: '外贸公司', href: lp('/services/foreign-trade/') },
          { label: '跨境电商公司', href: lp('/services/cross-border-ecommerce/') },
          { label: '国内代运营和电商公司', href: lp('/services/ecommerce-agencies/') },
          { label: '制造与工贸企业', href: lp('/services/manufacturing-trade/') },
        ],
        businessHeading: '业务类型',
        businessTypes: [
          { label: 'B2B', href: lp('/services/b2b/') },
          { label: 'B2C', href: lp('/services/b2c/') },
          { label: '个人 IP 与团队 IP', href: lp('/services/personal-team-ip/') },
        ],
        socialTitle: '社媒自动化',
        socialHref: lp('/services/social/'),
        socialSubheading: '面向社媒平台',
        socialPlatforms: [
          { label: 'ins / Instagram', href: lp('/services/social/instagram/') },
          { label: '小红书', href: lp('/services/social/xiaohongshu/') },
          { label: '抖音', href: lp('/services/social/douyin/') },
          { label: 'TikTok', href: lp('/services/social/tiktok/') },
          { label: 'Facebook', href: lp('/services/social/facebook/') },
          { label: '视频号', href: lp('/services/social/wechat-channels/') },
          { label: 'Reddit', href: lp('/services/social/reddit/') },
        ],
        generalHeading: '通用服务',
        generalItem: {
          label: '公司内部 AI 管理协作',
          href: lp('/services/internal-ai/'),
        },
        industrialHeading: '制造与工贸 · AI 数字化员工',
        industrialItems: [
          { label: 'AI 数字化员工（10 大业务域）', href: lp('/services/digital-employees/') },
          { label: '报价与审图', href: lp('/services/quoting-drawing-review/') },
          { label: '采购与仓储协同', href: lp('/services/procurement-warehousing/') },
          { label: '跟单与出口单证', href: lp('/services/order-tracking-export-docs/') },
        ],
      },
      capabilities: { label: '交付能力', href: lp('/capabilities/') },
      cases: { label: '案例与场景', href: lp('/cases/') },
      insights: { label: '改造洞察', href: lp('/insights/') },
      impact: {
        trigger: '实际增效',
        overviewLabel: '实际增效总览',
        overviewHref: `${lp('/cases/')}#impact`,
        items: [
          { label: '降低成本', href: `${lp('/cases/')}#cost-reduction` },
          { label: '减少沟通损耗', href: `${lp('/cases/')}#communication` },
          { label: '提高单位人效', href: `${lp('/cases/')}#productivity` },
          { label: '工时与 ROI 试算器', href: `${lp('/')}#calculator` },
        ],
      },
      resources: { label: '采购资源', href: lp('/resources/') },
      compare: { label: '对比', href: lp('/compare/') },
      games: { label: '游戏', href: lp('/games/') },
      ctaLabel: '预约试点',
      ctaHref: `${lp('/')}#contact`,
    };
  }

  return {
    services: {
      trigger: 'Services',
      allLabel: 'All automation services',
      allHref: lp('/services/'),
      audienceHeading: 'Audiences',
      audiences: [
        { label: 'Exporters & trading companies', href: lp('/services/foreign-trade/') },
        { label: 'Cross-border e-commerce', href: lp('/services/cross-border-ecommerce/') },
        { label: 'E-commerce agencies & operators', href: lp('/services/ecommerce-agencies/') },
        { label: 'Manufacturing & industrial trade', href: lp('/services/manufacturing-trade/') },
      ],
      businessHeading: 'Business types',
      businessTypes: [
        { label: 'B2B', href: lp('/services/b2b/') },
        { label: 'B2C', href: lp('/services/b2c/') },
        { label: 'Personal & team IP', href: lp('/services/personal-team-ip/') },
      ],
      socialTitle: 'Social automation',
      socialHref: lp('/services/social/'),
      socialSubheading: 'Social platforms',
      socialPlatforms: [
        { label: 'Instagram', href: lp('/services/social/instagram/') },
        { label: 'Xiaohongshu', href: lp('/services/social/xiaohongshu/') },
        { label: 'Douyin', href: lp('/services/social/douyin/') },
        { label: 'TikTok', href: lp('/services/social/tiktok/') },
        { label: 'Facebook', href: lp('/services/social/facebook/') },
        { label: 'WeChat Channels', href: lp('/services/social/wechat-channels/') },
        { label: 'Reddit', href: lp('/services/social/reddit/') },
      ],
      generalHeading: 'General services',
      generalItem: {
        label: 'Internal AI management & collaboration',
        href: lp('/services/internal-ai/'),
      },
      industrialHeading: 'Manufacturing & industrial trade · AI digital employees',
      industrialItems: [
        { label: 'AI digital employees (10 business domains)', href: lp('/services/digital-employees/') },
        { label: 'Quoting & drawing review', href: lp('/services/quoting-drawing-review/') },
        { label: 'Procurement & warehousing', href: lp('/services/procurement-warehousing/') },
        { label: 'Order tracking & export documents', href: lp('/services/order-tracking-export-docs/') },
      ],
    },
    capabilities: { label: 'Delivery', href: lp('/capabilities/') },
    cases: { label: 'Cases & Scenarios', href: lp('/cases/') },
    insights: { label: 'Insights', href: lp('/insights/') },
    impact: {
      trigger: 'ROI & Efficiency',
      overviewLabel: 'Efficiency overview',
      overviewHref: `${lp('/cases/')}#impact`,
      items: [
        { label: 'Lower operating costs', href: `${lp('/cases/')}#cost-reduction` },
        { label: 'Cut handoff friction', href: `${lp('/cases/')}#communication` },
        { label: 'Lift per-person output', href: `${lp('/cases/')}#productivity` },
        { label: 'Hours & ROI calculator', href: `${lp('/')}#calculator` },
      ],
    },
    resources: { label: 'Procurement', href: lp('/resources/') },
    compare: { label: 'Compare', href: lp('/compare/') },
    games: { label: 'Games', href: lp('/games/') },
    ctaLabel: 'Book a pilot',
    ctaHref: `${lp('/')}#contact`,
  };
}
