import { useLanguage } from '@/i18n/LanguageContext';
import type { Project } from '@/data/portfolio';
import type { ReturnContext } from '@/data/navigation';
import { getNextProjectSlug } from '@/data/projectOrder';
import { ChallengeCards } from './ChallengeCards';
import { BackLink } from './BackLink';
import { DetailToc, type TocItem } from './DetailToc';
import { ArrowLeft, ArrowRight, Calendar, Quote } from 'lucide-react';
import './euBusiness.css';

export function EuBusinessDetail({ project, from }: { project: Project; from: ReturnContext }) {
  const { t, content: { euOverview } } = useLanguage();
  const tocItems: TocItem[] = [
    { id: 'challenge', label: t.challengesSolutions },
    { id: 'impact', label: t.outcomes },
    { id: 'reflection', label: t.learned },
  ];

  return (
    <main className="detail-layout eu-detail" id="main-content" tabIndex={-1}>
      <DetailToc items={tocItems} hashPrefix={`#project/${project.slug}`} />
      <div className="detail-body">
        <BackLink from={from} />
        <header className="detail-header">
          <div className="detail-meta eu-detail-meta">
            <span className="detail-meta-item"><Calendar size={12} aria-hidden="true" /> {t.rolePeriod}: {project.period}</span>
            <span className="detail-meta-item"><span>{t.roleTransition.split(' → ')[0]}</span><ArrowRight size={12} aria-hidden="true" /><span>{t.roleTransition.split(' → ')[1]}</span></span>
          </div>
          <h1>{project.title}</h1>
          <div className="detail-overview">
            <h2 className="detail-overview-title">{t.overviewLabel}</h2>
            <p className="detail-overview-copy">{project.summary}</p>
            <p className="detail-overview-role">{euOverview.role}</p>
          </div>
        </header>

        <div className="detail-content">
          <section id="challenge">
            <h2>{t.challengesSolutions}</h2>
            <p>{euOverview.challenge}</p>
            <ChallengeCards
              key="eu-business-zero-to-one"
              cards={euOverview.findings.map(item => ({
                tag: item.category,
                title: item.title,
                desc: item.text,
                solution: item.solution,
              }))}
            />
          </section>
          <section id="impact">
            <h2>{t.outcomes}</h2>
            <dl className="project-metrics" aria-label={t.keyResults}>
              {euOverview.metrics.map(item => (
                <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
              ))}
            </dl>
            <p>{euOverview.impact}</p>
          </section>
          <section id="reflection">
            <h2>{t.learned}</h2>
            <div className="detail-reflection">
              <Quote size={22} aria-hidden="true" />
              <p>{euOverview.reflection}</p>
            </div>
          </section>
        </div>

        <nav className="detail-bottom" aria-label={t.moreProjects}>
          <a className="text-link" href="#projects">
            <ArrowLeft size={16} /> {t.allProjects}
          </a>
          <a className="text-link" href={`#project/${getNextProjectSlug(project.slug)}`}>
            {t.nextCase} <ArrowRight size={16} />
          </a>
        </nav>
      </div>
    </main>
  );
}
