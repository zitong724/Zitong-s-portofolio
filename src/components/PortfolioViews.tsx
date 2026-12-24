import type { Project } from '@/data/portfolio';
import { getNextProjectSlug } from '@/data/projectOrder';
import { getProjectImage } from '@/data/projectImages';
import { ProjectHero } from './ProjectHero';
import { DetailToc, type TocItem } from './DetailToc';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Calendar, ChevronDown, Printer, Quote } from 'lucide-react';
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
    .filter((project): project is Project => project !== undefined && !project.placeholder);
  const hasDetails = item.highlights.length > 0 || related.length > 0;
  return (
    <article className={`experience-row${expanded ? ' is-expanded' : ''}`}>
      <p className="period">{item.period}</p>
      <div className="experience-body">
        <div className="experience-heading">
          <h3>{item.company}</h3>
          {hasDetails && (
            <button className="disclosure-button" type="button" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setExpanded(value => !value)}>
              {expanded ? t.hideDetails : t.viewDetails}<ChevronDown size={15} aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="job-role">{item.role}<span className="role-divider" aria-hidden="true">|</span><span className="inline-location">{item.location}</span></p>
        <p className="row-copy">{item.description}</p>
        <p className="experience-achievement">{item.achievement}</p>
        {item.clients.length > 0 && (
          <p className="experience-clients">
            <span className="experience-clients-label">{t.clientsLabel}</span>
            {item.clients.join(' · ')}
          </p>
        )}
        {hasDetails && (
          <div id={detailsId} hidden={!expanded} className="experience-details">
            {item.highlights.length > 0 && (
              <ul className="experience-highlights">{item.highlights.map(text => <li key={text}>{text}</li>)}</ul>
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
          </div>
        )}
      </div>
    </article>
  );
}

export function HomeContent() {
  const { language, t, content: { profile, projects, experiences, education } } = useLanguage();
  const visibleProjects = projects.filter(item => !item.placeholder);
  return (
    <>
      <section id="about" className="content-section about-section">
        <div className="section-heading">
          <span>01</span>
          <h2>{t.about}</h2>
          <span className="heading-rule" />
        </div>
        <div className="about-paragraphs">
          {profile.about.map(text => (
            <p className="intro-paragraph" key={text}>{text}</p>
          ))}
        </div>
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
          {visibleProjects.map((item, index) => {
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
  const tocItems: TocItem[] = [
    { id: 'challenge', label: t.context },
    { id: 'role', label: t.myRole },
    ...(project.discovery ? [{ id: 'discovery', label: t.discovery }] : []),
    { id: 'actions', label: t.actions },
    { id: 'impact', label: t.outcomes },
    { id: 'reflection', label: t.learned },
  ];
  return (
    <main className="detail-layout" id="main-content" tabIndex={-1}>
      <DetailToc items={tocItems} hashPrefix={`#project/${project.slug}`} />
      <div className="detail-body">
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
            <span className="detail-meta-item"><Calendar size={12} aria-hidden="true" /> {t.rolePeriod}: {project.period}</span>
          </div>
          <h1 className={image?.hasTitle ? 'visually-hidden' : undefined}>{project.title}</h1>
          <div className="detail-overview">
            <h2 className="detail-overview-title"><Briefcase size={14} aria-hidden="true" /> {t.overviewLabel}</h2>
            <p className="detail-overview-copy">{project.summary}</p>
          </div>
          <Tags items={project.tags} />
        </header>
        <div className="detail-content">
          <section id="challenge">
            <h2>{t.context}</h2>
            <p>{project.context}</p>
            {project.contextPoints && project.contextPoints.length > 0 && (
              <ul className="challenge-points">
                {project.contextPoints.map((point, index) => (
                  <li key={point}>
                    <p className="challenge-point">{point}</p>
                    {project.solutions?.[index] && (
                      <p className="challenge-solution">
                        <span className="challenge-solution-label">{t.solutionLabel}</span>
                        {project.solutions[index]}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section id="role">
            <h2>{t.myRole}</h2>
            <p>{project.responsibility}</p>
          </section>
          {project.discovery && (
            <section id="discovery">
              <h2>{t.discovery}</h2>
              <p>{project.discovery}</p>
            </section>
          )}
          <section id="actions">
            <h2>{t.actions}</h2>
            <div className="detail-points">
              {project.actions.map((item, index) => (
                <article className="detail-point" key={item.title}>
                  <span className="detail-point-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div className="detail-point-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section id="impact">
            <h2>{t.outcomes}</h2>
            <ProjectMetrics items={project.metrics} />
            <p>{project.outcome}</p>
          </section>
          <section id="reflection">
            <h2>{t.learned}</h2>
            <div className="detail-reflection">
              <Quote size={22} aria-hidden="true" />
              <p>{project.takeaway}</p>
            </div>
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
      </div>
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
            <p className="resume-achievement">{item.achievement}</p>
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
            <p className="resume-achievement">{item.achievement}</p>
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
