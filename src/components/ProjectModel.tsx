import type { ProjectModel as ProjectModelData } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import modelEn from '../assets/outreach-model.png';
import modelZh from '../assets/outreach-model.zh.png';
import modelEnMobile from '../assets/outreach-model.mobile.png';
import modelZhMobile from '../assets/outreach-model.zh.mobile.png';

// 运作模型整体以一张成品图呈现：产品能力 / 运营机制两条基础、各市场自主执行五步与数据回流。
// 桌面与移动各出一版，窄屏换成竖排长图，保证字号不被压小。
const sizes = {
  en: { w: 1040, h: 447, mobile: { w: 376, h: 872 } },
  zh: { w: 1040, h: 385, mobile: { w: 376, h: 748 } },
};

export function ProjectModel({ model }: { model: ProjectModelData }) {
  const { language } = useLanguage();
  const desktop = language === 'zh' ? modelZh : modelEn;
  const mobile = language === 'zh' ? modelZhMobile : modelEnMobile;
  const size = sizes[language];

  return (
    <figure className="project-model-figure">
      <picture>
        <source media="(max-width: 760px)" srcSet={mobile} width={size.mobile.w} height={size.mobile.h} />
        <img
          src={desktop}
          alt={`${model.subtitle} ${model.title}`}
          width={size.w}
          height={size.h}
          loading="lazy"
          decoding="async"
        />
      </picture>
    </figure>
  );
}
