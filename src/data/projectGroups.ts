import type { Language } from '@/i18n/LanguageContext';

/**
 * 首页「精选项目」的岗位技能包分组。
 * slugs 顺序即展示顺序，同时也是详情页 P1–P9 编号与「下一个项目」的顺序。
 */
export interface ProjectGroup {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  slugs: string[];
}

export const PROJECT_GROUPS: ProjectGroup[] = [
  {
    id: 'product-marketing',
    name: {
      en: 'Product Marketing & Go-to-Market',
      zh: '产品营销与市场进入',
    },
    description: {
      en: 'Launch, positioning and localization — turning market and advertiser signals into roadmap priorities.',
      zh: '上市、定位与本地化——把市场与广告主的信号变成产品优先级。',
    },
    slugs: ['product-marketing-eu', 'apac-inbound-voc'],
  },
  {
    id: 'product-operations',
    name: {
      en: 'Product & Business Operations',
      zh: '产品与业务运营',
    },
    description: {
      en: 'Process design, tooling and automation — from a spreadsheet prototype to shipped products, measured by adoption.',
      zh: '流程设计、工具与自动化——从表格原型做到正式产品，用采用率衡量效果。',
    },
    slugs: ['budget-planning-tools', 'seller-outreach-system', 'ai-ops-workflow-migration'],
  },
  {
    id: 'client-solutions',
    name: {
      en: 'Client Solutions & Account Growth',
      zh: '客户方案与客户增长',
    },
    description: {
      en: 'Onboarding, enablement and service quality for merchants and advertisers.',
      zh: '商家与广告主的入驻、赋能与服务体验。',
    },
    slugs: ['seller-academy-platforms', 'merchant-education-enablement', 'customer-service-im-chatbot'],
  },
  {
    id: 'zero-to-one',
    name: {
      en: 'Building a Business from 0 to 1',
      zh: '业务从 0 到 1',
    },
    description: {
      en: 'Standing up a market from scratch: team, ways of working, product and revenue.',
      zh: '从零搭起一个市场：团队、协作方式、产品与收入。',
    },
    slugs: ['eu-business-zero-to-one'],
  },
];

/** 扁平后的项目展示顺序（P1–P9） */
export const PROJECT_ORDER: string[] = PROJECT_GROUPS.flatMap(group => group.slugs);

/** 某个项目在首页的连续编号（从 1 开始） */
export function getProjectNumber(slug: string): number {
  return PROJECT_ORDER.indexOf(slug) + 1;
}
