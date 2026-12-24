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
      en: 'Process design, tooling and automation — from outreach systems and AI workflows to building service products from zero.',
      zh: '流程设计、工具与自动化——从商家触达体系、AI 工作流到客服产品从 0 到 1 的建设。',
    },
    slugs: ['seller-outreach-system', 'ai-ops-workflow-migration', 'customer-service-im-chatbot'],
  },
  {
    id: 'client-operations-insights',
    name: {
      en: 'Client Operations & Market Insights',
      zh: '客户运营与市场洞察',
    },
    description: {
      en: 'Merchant enablement, education and service quality, informed by customer and market signals.',
      zh: '商家赋能、教育与服务体验，并以客户和市场洞察指导运营。',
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
      en: 'Standing up markets and products from scratch: launch, team, ways of working and tooling.',
      zh: '从零搭起市场与产品：上市、团队、协作方式与工具。',
    },
    slugs: ['product-marketing-eu', 'eu-business-zero-to-one', 'budget-planning-tools'],
  },
];

/** 扁平后的项目展示顺序（P1–P9） */
export const PROJECT_ORDER: string[] = PROJECT_GROUPS.flatMap(group => group.slugs);

/** 某个项目在首页的连续编号（从 1 开始） */
export function getProjectNumber(slug: string): number {
  return PROJECT_ORDER.indexOf(slug) + 1;
}
