import { experienceHref, type ReturnContext } from '@/data/navigation';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowLeft } from 'lucide-react';

/** 详情页返回入口：优先回到进入来源（具体经历 / 对应项目分组），否则沿用默认行为 */
export function BackLink({ from, parentSlug }: { from: ReturnContext; parentSlug?: string }) {
  const { t, content: { experiences, projects } } = useLanguage();

  if (from?.type === 'experience') {
    const item = experiences[from.index];
    if (item) {
      return (
        <a className="text-link back-link" href={experienceHref(from.index)}>
          <ArrowLeft size={17} /> {t.backTo} {item.company}
        </a>
      );
    }
  }

  if (from?.type === 'project') {
    const item = projects.find(project => project.slug === from.slug);
    if (item) {
      return (
        <a className="text-link back-link" href={`#project/${from.slug}`}>
          <ArrowLeft size={17} /> {t.backTo} {item.title}
        </a>
      );
    }
  }

  if (from?.type === 'projects') {
    return (
      <a className="text-link back-link" href={from.group ? `#projects/${from.group}` : '#projects'}>
        <ArrowLeft size={17} /> {t.backProjects}
      </a>
    );
  }

  return (
    <a className="text-link back-link" href={parentSlug ? `#project/${parentSlug}` : '#projects'}>
      <ArrowLeft size={17} /> {parentSlug ? t.backEu : t.backProjects}
    </a>
  );
}
