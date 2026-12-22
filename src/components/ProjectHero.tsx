import type { Project } from '@/data/portfolio';
import { getProjectImage } from '@/data/projectImages';
import { useLanguage } from '@/i18n/LanguageContext';

export function ProjectHero({ project }: { project: Project }) {
  const { language, t } = useLanguage();
  const image = getProjectImage(project.slug, language);
  if (!image) return null;
  return (
    <figure className="project-hero">
      <img src={image.src} alt="" width={image.width} height={image.height} fetchPriority="high" decoding="async" />
      <figcaption>{t.conceptIllustration}</figcaption>
    </figure>
  );
}
