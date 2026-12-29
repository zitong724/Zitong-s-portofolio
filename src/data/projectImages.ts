import researchEn from '@/assets/client-business-research.title.svg';
import researchZh from '@/assets/client-business-research.zh.title.svg';
import euBusinessEn from '@/assets/eu-business-zero-to-one.title.svg';
import euBusinessZh from '@/assets/eu-business-zero-to-one.zh.title.svg';
import outreachEn from '@/assets/seller-outreach-system.title.svg';
import outreachZh from '@/assets/seller-outreach-system.zh.title.svg';
import apacEn from '@/assets/apac-inbound-voc.title.svg';
import apacZh from '@/assets/apac-inbound-voc.zh.title.svg';
import sellerEduEn from '@/assets/seller-academy-platforms.title.svg';
import sellerEduZh from '@/assets/seller-academy-platforms.zh.title.svg';
import planningEn from '@/assets/budget-planning-tools.title.svg';
import planningZh from '@/assets/budget-planning-tools.zh.title.svg';
import customerServiceEn from '@/assets/customer-service-im-chatbot.title.svg';
import customerServiceZh from '@/assets/customer-service-im-chatbot.zh.title.svg';
import productMarketingEn from '@/assets/product-marketing-eu.title.svg';
import productMarketingZh from '@/assets/product-marketing-eu.zh.title.svg';
import aiOpsEn from '@/assets/ai-ops-workflow-migration.title.svg';
import aiOpsZh from '@/assets/ai-ops-workflow-migration.zh.title.svg';
import productDelistEn from '@/assets/product-delist-gtm.title.svg';
import productDelistZh from '@/assets/product-delist-gtm.zh.title.svg';
import type { Language } from '@/i18n/LanguageContext';

interface ProjectImage {
  src: string;
  width: number;
  height: number;
  hasTitle: boolean;
}

const image = (src: string): ProjectImage => ({
  src, width: 1920, height: 1050, hasTitle: true,
});

const projectImages: Record<string, Record<Language, ProjectImage>> = {
  'client-business-research': { en: image(researchEn), zh: image(researchZh) },
  'eu-business-zero-to-one': { en: image(euBusinessEn), zh: image(euBusinessZh) },
  'seller-outreach-system': { en: image(outreachEn), zh: image(outreachZh) },
  'apac-inbound-voc': { en: image(apacEn), zh: image(apacZh) },
  'seller-academy-platforms': { en: image(sellerEduEn), zh: image(sellerEduZh) },
  'budget-planning-tools': { en: image(planningEn), zh: image(planningZh) },
  'customer-service-im-chatbot': { en: image(customerServiceEn), zh: image(customerServiceZh) },
  'product-marketing-eu': { en: image(productMarketingEn), zh: image(productMarketingZh) },
  'ai-ops-workflow-migration': { en: image(aiOpsEn), zh: image(aiOpsZh) },
  'product-delist-gtm': { en: image(productDelistEn), zh: image(productDelistZh) },
};

export function getProjectImage(slug: string, language: Language): ProjectImage | undefined {
  return projectImages[slug]?.[language];
}
