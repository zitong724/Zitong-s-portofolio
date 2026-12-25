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
    id: 'product-operations-marketing',
    name: {
      en: 'Product Operations & Marketing',
      zh: '产品运营与营销',
    },
    description: {
      en: 'Process design, tooling and service build-out — from outreach systems to AI-assisted operations and a customer support stack built from zero.',
      zh: '流程设计、工具与服务搭建——从触达体系到 AI 辅助运营，以及从零搭起的客服体系。',
    },
    slugs: ['seller-outreach-system', 'ai-ops-workflow-migration', 'customer-service-im-chatbot'],
  },
  {
    id: 'client-operations-industry-insight',
    name: {
      en: 'Client Operations & Industry Insight',
      zh: '客户运营与行业洞察',
    },
    description: {
      en: 'Merchant education at scale, fulfillment training and industry insight — turning what clients need into programs and product priorities.',
      zh: '商家教育的规模化、履约培训与行业洞察——把客户需求变成培训项目与产品优先级。',
    },
    slugs: ['seller-academy-platforms', 'merchant-education-enablement', 'apac-inbound-voc'],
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
    slugs: ['eu-business-zero-to-one', 'product-marketing-eu', 'budget-planning-tools'],
  },
];

/** 扁平后的项目展示顺序（P1–P9） */
export const PROJECT_ORDER: string[] = PROJECT_GROUPS.flatMap(group => group.slugs);

/** 某个项目在首页的连续编号（从 1 开始） */
export function getProjectNumber(slug: string): number {
  return PROJECT_ORDER.indexOf(slug) + 1;
}
