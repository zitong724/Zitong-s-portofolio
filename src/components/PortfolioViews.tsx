import type { Project } from '@/data/portfolio';
import { getNextProjectSlug } from '@/data/projectOrder';
import { getProjectImage } from '@/data/projectImages';
import { ProjectHero } from './ProjectHero';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Printer } from 'lucide-react';
import { useId, useState } from 'react';
import type { experiences as ExperienceData } from '@/data/portfolio';

export function Tags({ items }: { items: string[] }) {
  const { t } = useLanguage();
  return (
    <ul className="tags" aria-label={t.focusAreas}>
      {items.map(tag => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

function HighlightedText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
        part.startsWith('**') && part.endsWith('**')
          ? <span className="keyword" key={index}>{part.slice(2, -2)}</span>
          : part,
      )}
    </>
  );
}

function ProjectMetrics({ items }: { items: Project['metrics'] }) {
  const { t } = useLanguage();
  if (!items?.length) return null;
  return (
    <dl className="project-metrics" aria-label={t.keyResults}>
      {items.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
    </dl>
  );
}

function ExperienceRow({ item, projects }: { item: (typeof ExperienceData)[number]; projects: Project[] }) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const related = (item.projectSlugs ?? [])
    .map(slug => projects.find(project => project.slug === slug))
    .filter((project): project is Project => Boolean(project));
  return (
    <article className={`experience-row${expanded ? ' is-expanded' : ''}`}>
      <p className="period">{item.period}</p>
      <div className="experience-body">
        <div className="experience-heading">
          <h3>{item.company}</h3>
          {item.highlights.length > 0 && (
            <button className="disclosure-button" type="button" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setExpanded(value => !value)}>
              {expanded ? t.hideDetails : t.viewDetails}<ChevronDown size={15} aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="job-role">{item.role}<span className="role-divider" aria-hidden="true">|</span><span className="inline-location">{item.location}</span></p>
        <p className="row-copy">{item.description}</p>
        {item.clients.length > 0 && (
          <p className="experience-clients">
            <span className="experience-clients-label">{t.clientsLabel}</span>
            {item.clients.join(' · ')}
          </p>
        )}
        {related.length > 0 && (
          <div className="experience-projects">
            <span className="experience-projects-label">{t.relatedProjects}</span>
            <div className="experience-projects-links">
              {related.map(project => (
                <a className="experience-project-link" key={project.slug} href={`#project/${project.slug}`}>
                  {project.title}<ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
        {item.highlights.length > 0 && (
          <div id={detailsId} hidden={!expanded} className="experience-details">
            <ul className="experience-highlights">{item.highlights.map(text => <li key={text}>{text}</li>)}</ul>
          </div>
        )}
      </div>
    </article>
  );
}

export function HomeContent() {
  const { language, t, content: { profile, projects, experiences, education } } = useLanguage();
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const aboutId = useId();
  return (
    <>
      <section id="about" className="content-section">
        <div className="section-heading">
          <span>01</span>
          <h2>{t.about}</h2>
          <span className="heading-rule" />
        </div>
        <p className="intro-paragraph">{profile.intro}</p>
        <div className="about-copy" id={aboutId} hidden={!aboutExpanded}>
          <div className="about-panel">
            {profile.aboutStatement.map(text => (
              <p key={text}><HighlightedText text={text} /></p>
            ))}
          </div>
        </div>
        <button className="disclosure-button about-disclosure" type="button" aria-expanded={aboutExpanded} aria-controls={aboutId} onClick={() => setAboutExpanded(value => !value)}>
          {aboutExpanded ? t.readLess : t.readMore}<ChevronDown size={15} aria-hidden="true" />
        </button>
      </section>
      <section id="experience" className="content-section">
        <div className="section-heading">
          <span>02</span>
          <h2>{t.experience}</h2>
          <span className="heading-rule" />
        </div>
        <div className="experience-list">
          <div className="experience-group">
            <div className="experience-group-header">
              <h3>{t.bytedanceGroup}</h3>
            </div>
            <div className="experience-group-roles">
              {experiences.filter(item => item.group === 'bytedance').map(item => (
                <ExperienceRow item={item} projects={projects} key={item.period} />
              ))}
            </div>
          </div>
          {experiences.filter(item => item.group !== 'bytedance').map(item => (
            <ExperienceRow item={item} projects={projects} key={item.period} />
          ))}
        </div>
      </section>
      <section id="projects" className="content-section">
        <div className="section-heading">
          <span>03</span>
          <h2>{t.projects}</h2>
          <span className="heading-rule" />
        </div>
        <div className="project-list">
          {projects.map((item, index) => {
            const image = getProjectImage(item.slug, language);
            return (
            <a
              className="project-row"
              key={item.slug}
              href={`#project/${item.slug}`}
              aria-labelledby={`project-title-${item.slug}`}
            >
              <div className={`project-cover ${image ? 'project-cover-image' : `project-cover-${index % 3}`}`} aria-hidden="true">
                {image ? (
                  <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
                ) : (
                  <span className="project-cover-number">P{index + 1}</span>
                )}
              </div>
              <div className="project-body">
                <h3 id={`project-title-${item.slug}`} className={image?.hasTitle ? 'visually-hidden' : undefined}>
                  {item.title}
                </h3>
                <p className="row-copy">{item.summary}</p>
                <Tags items={item.tags} />
                <span className="read-case">
                  {t.viewProject} <ArrowRight size={15} />
                </span>
              </div>
            </a>
            );
          })}
        </div>
      </section>
      <section id="education" className="content-section">
        <div className="section-heading">
          <span>04</span>
          <h2>{t.education}</h2>
          <span className="heading-rule" />
        </div>
        <div className="education-list">
          {education.map(item => (
            <article key={item.institution}>
              <p className="period">{item.period}</p>
              <h4>{item.institution}</h4>
              <p className="row-copy">{item.degree}</p>
            </article>
          ))}
        </div>
      </section>
      <footer className="content-footer">
        <span>ZW · {profile.role}</span>
        <p>
          {t.inspiredBy}{' '}
          <a href="https://brittanychiang.com" target="_blank" rel="noreferrer">
            Brittany Chiang <ArrowUpRight size={12} />
          </a>
          .
        </p>
      </footer>
    </>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const { language, t, content: { projects } } = useLanguage();
  const image = getProjectImage(project.slug, language);
  const parent = projects.find(item => item.slug === project.parentSlug);
  const nextSlug = getNextProjectSlug(project.slug);
  return (
    <main className="detail-layout" id="main-content" tabIndex={-1}>
      <a
        className="text-link back-link"
        href={parent ? `#project/${parent.slug}` : '#projects'}
      >
        <ArrowLeft size={17} />{' '}
        {parent ? t.backEu : t.backProjects}
      </a>
      <ProjectHero project={project} />
      <header className={`detail-header${image ? ' has-project-image' : ''}`}>
        <div className="detail-meta project-detail-meta">
          <span>{t.rolePeriod}: {project.period}</span>
        </div>
        <h1 className={image?.hasTitle ? 'visually-hidden' : undefined}>{project.title}</h1>
        <p className="detail-lead">{project.summary}</p>
      </header>
      <div className="detail-content">
        <section>
          <h2>{t.context}</h2>
          <p>{project.context}</p>
        </section>
        <section>
          <h2>{t.myRole}</h2>
          <p>{project.responsibility}</p>
        </section>
        <section>
          <h2>{t.actions}</h2>
          <div className="detail-points">
            {project.actions.map(item => (
              <article className="detail-point" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section>
          <h2>{t.outcomes}</h2>
          <ProjectMetrics items={project.metrics} />
          <p>{project.outcome}</p>
        </section>
        <section>
          <h2>{t.learned}</h2>
          <p>{project.takeaway}</p>
        </section>
      </div>
      <nav className="detail-bottom" aria-label={t.moreProjects}>
        <a className="text-link" href="#projects">
          <ArrowLeft size={16} /> {t.allProjects}
        </a>
        <a
          className="text-link"
          href={`#project/${parent?.slug ?? nextSlug}`}
        >
          {parent ? t.exploreEu : t.nextCase}{' '}
          <ArrowRight size={16} />
        </a>
      </nav>
    </main>
  );
}

export function ResumeView() {
  const { t, content: { profile, projects, experiences, education, competencies } } = useLanguage();
  return (
    <main className="resume-layout" id="main-content" tabIndex={-1}>
      <div className="resume-controls">
        <a className="text-link" href="#experience">
          <ArrowLeft size={17} /> {t.backExperience}
        </a>
        <button
          className="outline-button"
          type="button"
          onClick={() => window.print()}
        >
          <Printer size={16} /> {t.printResume}
        </button>
      </div>
      <header className="resume-header">
        <p className="eyebrow">{t.resumeSummary}</p>
        <h1>{profile.name}</h1>
        <h2>
          {profile.roleLines.map(line => (
            <span className="profile-role-line" key={line}>{line}</span>
          ))}
        </h2>
        <p>{profile.intro}</p>
      </header>
      <section className="resume-section">
        <h2>{t.experience}</h2>
        <div className="resume-group-heading">
          <h3>{t.bytedanceGroup}</h3>
        </div>
        {experiences.filter(item => item.group === 'bytedance').map(item => (
          <article key={item.period} className="resume-subrole">
            <div className="resume-job-heading">
              <h3>{item.company}</h3>
              <span>{item.period}</span>
            </div>
            <p className="job-role">{item.role}</p>
            <p className="job-location">{item.location}</p>
            <p>{item.description}</p>
            {item.clients.length > 0 && (
              <p className="resume-clients">
                <span>{t.clientsLabel}</span>
                {item.clients.join(' · ')}
              </p>
            )}
            {item.highlights.length > 0 && (
              <ul className="experience-highlights">
                {item.highlights.map(text => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
        {experiences.filter(item => item.group !== 'bytedance').map(item => (
          <article key={item.period}>
            <div className="resume-job-heading">
              <h3>{item.company}</h3>
              <span>{item.period}</span>
            </div>
            <p className="job-role">{item.role}</p>
            <p className="job-location">{item.location}</p>
            <p>{item.description}</p>
            {item.clients.length > 0 && (
              <p className="resume-clients">
                <span>{t.clientsLabel}</span>
                {item.clients.join(' · ')}
              </p>
            )}
            {item.highlights.length > 0 && (
              <ul className="experience-highlights">
                {item.highlights.map(text => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>
      <section className="resume-section">
        <h2>{t.projects}</h2>
        {projects.map(item => (
          <article key={item.slug}>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <ProjectMetrics items={item.metrics} />
          </article>
        ))}
      </section>
      <section className="resume-section">
        <h2>{t.education}</h2>
        {education.map(item => (
          <article key={item.institution}>
            <div className="resume-job-heading">
              <h3>{item.institution}</h3>
              <span>{item.period}</span>
            </div>
            <p>{item.degree}</p>
          </article>
        ))}
      </section>
      <section className="resume-section">
        <h2>{t.competencies}</h2>
        <p>{competencies.join(' · ')}</p>
      </section>
    </main>
  );
}
