/** 头图编号 01–09 对应的项目顺序，供「下一个项目」跳转；占位项目不参与 */
export const PROJECT_SEQUENCE = [
  'eu-business-zero-to-one',        // 01
  'product-marketing-eu',           // 02
  'budget-planning-tools',          // 03
  'seller-academy-platforms',       // 04
  'seller-outreach-system',         // 05
  'apac-inbound-voc',               // 06
  'ai-ops-workflow-migration',      // 07
  'customer-service-im-chatbot',    // 08
  'merchant-education-enablement',  // 09
];

export function getNextProjectSlug(slug: string): string {
  const i = PROJECT_SEQUENCE.indexOf(slug);
  if (i === -1) return PROJECT_SEQUENCE[0];
  return PROJECT_SEQUENCE[(i + 1) % PROJECT_SEQUENCE.length];
}
