import { Fragment, type ReactNode } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Project } from '@/data/portfolio';
import { getNextProjectSlug } from '@/data/projectOrder';
import { getProjectImage } from '@/data/projectImages';
import { ProjectHero } from './ProjectHero';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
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
  const { language, t, content: { euSections, projects } } = useLanguage();
  const germanyProject = projects.find(item => item.slug === 'product-marketing-eu')!;
  const image = getProjectImage(project.slug, language);
  return (
    <main className="detail-layout eu-detail" id="main-content" tabIndex={-1}>
      <a className="text-link back-link" href="#projects">
        <ArrowLeft size={17} /> {t.backProjects}
      </a>
      <ProjectHero project={project} />
      <header className="detail-header has-project-image">
        <div className="detail-meta eu-detail-meta">
          <span>{t.rolePeriod}: {project.period}</span>
          <span>{t.roleTransition}</span>
        </div>
        <h1 className={image?.hasTitle ? 'visually-hidden' : undefined}>{project.title}</h1>
        <p className="detail-lead">{project.summary}</p>
      </header>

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

      <nav className="detail-bottom" aria-label={t.moreProjects}>
        <a className="text-link" href="#projects">
          <ArrowLeft size={16} /> {t.allProjects}
        </a>
        <a className="text-link" href={`#project/${getNextProjectSlug(project.slug)}`}>
          {t.nextCase} <ArrowRight size={16} />
        </a>
      </nav>
    </main>
  );
}
