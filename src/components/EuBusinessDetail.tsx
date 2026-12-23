import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Project } from '@/data/portfolio';
import { getNextProjectSlug } from '@/data/projectOrder';
import { getProjectImage } from '@/data/projectImages';
import { ProjectHero } from './ProjectHero';
import { DetailToc, type TocItem } from './DetailToc';
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Calendar, ChevronDown, ChevronUp, Lightbulb, Quote } from 'lucide-react';
import type { euSections } from '@/data/euBusiness';
import './euBusiness.css';

type Workstream = { title: string; text: string; wide?: boolean; relatedProject?: { slug: string; label: string } };
type EuPart = (typeof euSections)[number]['parts'][number];
type Point = { title?: string; text: string; relatedProject?: Workstream['relatedProject'] };

function Group({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="eu-group">
      <h3>{title}</h3>
      {intro && <p className="eu-group-intro">{intro}</p>}
      {children}
    </section>
  );
}

function Points({ items }: { items: Point[] }) {
  return (
    <div className="eu-points">
      {items.map((item, index) => (
        <article className="eu-point" key={item.title ?? index}>
          {item.title && <h4>{item.title}</h4>}
          <p>{item.text}</p>
          {item.relatedProject && (
            <a className="text-link eu-point-link" href={`#project/${item.relatedProject.slug}`}>
              {item.relatedProject.label} <ArrowRight size={14} />
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

function GermanyCaseCard({ project, description, readLabel }: {
  project: Project;
  description: string;
  readLabel: string;
}) {
  return (
    <a className="eu-related-case" href={`#project/${project.slug}`}>
      <h4>
        {project.title}
        <ArrowUpRight size={16} />
      </h4>
      <p>{description}</p>
      <span className="read-case">
        {readLabel} <ArrowRight size={13} />
      </span>
    </a>
  );
}

function Part({ part, germanyProject, germanyDescription, readGermany }: {
  part: EuPart;
  germanyProject: Project;
  germanyDescription: string;
  readGermany: string;
}) {
  const points: Point[] = [
    ...(part.analysis ?? []).map(lens => ({ title: lens.title, text: lens.text })),
    ...part.workstreams.map(w => ({ title: w.title, text: w.text, relatedProject: w.relatedProject })),
  ];
  return (
    <Group title={part.title} intro={part.intro}>
      <Points items={points} />
      {part.relatedCase && (
        <GermanyCaseCard
          project={germanyProject}
          description={germanyDescription}
          readLabel={readGermany}
        />
      )}
    </Group>
  );
}

export function EuBusinessDetail({ project, activeSection }: { project: Project; activeSection?: string }) {
  const { language, t, content: { euSections, projects, euOverview } } = useLanguage();
  const germanyProject = projects.find(item => item.slug === 'product-marketing-eu')!;
  const image = getProjectImage(project.slug, language);
  const tocItems: TocItem[] = [
    { id: 'challenge', label: t.context },
    { id: 'role', label: t.myRole },
    { id: 'discovery', label: t.discovery },
    {
      id: 'actions',
      label: t.actions,
      children: euSections.map((section, index) => ({
        id: section.id,
        label: `0${index + 1} ${section.label}`,
      })),
    },
    { id: 'impact', label: t.outcomes },
    { id: 'reflection', label: t.learned },
  ];
  const [storyOpen, setStoryOpen] = useState(false);

  const openStoryAt = (id: string) => {
    if (storyOpen) return;
    setStoryOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nextHash = `#project/${project.slug}/${id}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(window.history.state, '', nextHash);
      }
    }));
  };

  useEffect(() => {
    const prefix = `#project/${project.slug}/`;
    if (!window.location.hash.startsWith(prefix)) return;
    const id = window.location.hash.slice(prefix.length);
    setStoryOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }));
  }, [project.slug]);

  return (
    <main className={`detail-layout eu-detail${storyOpen ? '' : ' is-story-collapsed'}`} id="main-content" tabIndex={-1}>
      {storyOpen && (
        <DetailToc items={tocItems} hashPrefix={`#project/${project.slug}`} onNavigate={openStoryAt} />
      )}
      <div className="detail-body">
      <a className="text-link back-link" href="#projects">
        <ArrowLeft size={17} /> {t.backProjects}
      </a>
      <ProjectHero project={project} />
      <header className="detail-header has-project-image">
        <div className="detail-meta eu-detail-meta">
          <span className="detail-meta-item"><Calendar size={12} aria-hidden="true" /> {t.rolePeriod}: {project.period}</span>
          <span className="detail-meta-item"><span>{t.roleTransition.split(' → ')[0]}</span><ArrowRight size={12} aria-hidden="true" /><span>{t.roleTransition.split(' → ')[1]}</span></span>
        </div>
        <h1 className={image?.hasTitle ? 'visually-hidden' : undefined}>{project.title}</h1>
        <div className="detail-overview">
          <h2 className="detail-overview-title"><Briefcase size={14} aria-hidden="true" /> {t.overviewLabel}</h2>
          <p className="detail-overview-copy">{project.summary}</p>
        </div>
      </header>

      {!storyOpen && (
        <div className="eu-story-gate">
          <span className="eu-story-rule" aria-hidden="true" />
          <button
            type="button"
            className="eu-story-toggle"
            onClick={() => setStoryOpen(true)}
            aria-expanded={false}
            aria-controls="eu-story-body"
          >
            {t.readStory}
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          <span className="eu-story-rule" aria-hidden="true" />
        </div>
      )}

      {storyOpen && (
      <div className="eu-story-body" id="eu-story-body">
      <div className="detail-content eu-overview">
        <section id="challenge">
          <h2>{t.context}</h2>
          <p>{euOverview.challenge}</p>
        </section>
        <section id="role">
          <h2>{t.myRole}</h2>
          <p>{euOverview.role}</p>
        </section>
        <section id="discovery">
          <h2>{t.discovery}</h2>
          <div className="eu-findings">
            {euOverview.findings.map(item => (
              <article className="eu-finding" key={item.title}>
                <div className="eu-finding-head">
                  <span className="eu-finding-icon" aria-hidden="true"><Lightbulb size={15} /></span>
                  {'category' in item && item.category && (
                    <span className="eu-finding-cat">{item.category}</span>
                  )}
                  <h3>{item.title}</h3>
                </div>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="eu-work" id="actions">
        <h2>{t.actions}</h2>
        <nav className="eu-case-nav" aria-label={t.insideCase}>
          {euSections.map((section, index) => (
            <Fragment key={section.id}>
              {index > 0 && (
                <span className="eu-nav-arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              )}
              <a
                href={`#project/${project.slug}/${section.id}`}
                aria-current={activeSection === section.id ? 'location' : undefined}
              >
                <span className="eu-nav-number">0{index + 1}</span>
                <span>{section.label}</span>
              </a>
            </Fragment>
          ))}
        </nav>

        <div className="eu-phases">
          {euSections.map((section, index) => (
            <section className="eu-phase" id={section.id} key={section.id}>
              <header className="eu-phase-header">
                <span className="eu-phase-number">0{index + 1}</span>
                <h2>{section.title}</h2>
              </header>
              <p className="eu-phase-intro">{section.intro}</p>
              {section.parts.map(part => (
                <Part
                  key={part.title}
                  part={part}
                  germanyProject={germanyProject}
                  germanyDescription={t.germanyDescription}
                  readGermany={t.readGermany}
                />
              ))}
            </section>
          ))}
        </div>
      </section>

      <div className="detail-content eu-outcome">
        <section id="impact">
          <h2>{t.outcomes}</h2>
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

        <button
          type="button"
          className="eu-story-collapse"
          onClick={() => {
            setStoryOpen(false);
            requestAnimationFrame(() => requestAnimationFrame(() => {
              document.querySelector('.eu-story-gate')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }));
          }}
        >
          <ChevronUp size={14} aria-hidden="true" /> {t.closeStory}
        </button>
      </div>
      )}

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
