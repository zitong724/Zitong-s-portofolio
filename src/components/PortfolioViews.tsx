import type { Project } from '@/data/portfolio';
import { getNextProjectSlug } from '@/data/projectOrder';
import { parseHash, projectHref, type ReturnContext } from '@/data/navigation';
import { DetailToc, type TocItem } from './DetailToc';
import { ProjectExplorer } from './ProjectExplorer';
import { ChallengeCards } from './ChallengeCards';
import { ProjectModel } from './ProjectModel';
import { BackLink } from './BackLink';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, ChevronDown, Printer, Quote } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import type { experiences as ExperienceData } from '@/data/portfolio';

function ProjectMetrics({ items }: { items: Project['metrics'] }) {
  const { t } = useLanguage();
  if (!items?.length) return null;
  return (
    <dl className="project-metrics" aria-label={t.keyResults}>
      {items.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
    </dl>
  );
}

function ExperienceRow({
  item,
  projects,
  experienceIndex,
  focusIndex,
}: {
  item: (typeof ExperienceData)[number];
  projects: Project[];
  experienceIndex: number;
  focusIndex: number | null;
}) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const from = { type: 'experience' as const, index: experienceIndex };

  useEffect(() => {
    if (focusIndex === experienceIndex) setExpanded(true);
  }, [focusIndex, experienceIndex]);

  const related = (item.projectSlugs ?? [])
    .map(slug => projects.find(project => project.slug === slug))
    .filter((project): project is Project => project !== undefined && !project.placeholder);
  const linkMap = new Map<number, Project[]>();
  (item.projectLinks ?? []).forEach(link => {
    const target = related.find(project => project.slug === link.slug);
    if (!target) return;
    linkMap.set(link.highlight, [...(linkMap.get(link.highlight) ?? []), target]);
  });
  const linkedSlugs = new Set([...linkMap.values()].flat().map(project => project.slug));
  const leftover = related.filter(project => !linkedSlugs.has(project.slug));
  const hasDetails = item.highlights.length > 0 || leftover.length > 0;
  return (
    <article id={`experience-${experienceIndex}`} className={`experience-row${expanded ? ' is-expanded' : ''}`}>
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
        <p className="experience-achievement">{item.description}</p>
        {item.clients.length > 0 && (
          <p className="experience-clients">
            <span className="experience-clients-label">{t.clientsLabel}</span>
            {item.clients.join(' · ')}
          </p>
        )}
        {hasDetails && (
          <div id={detailsId} hidden={!expanded} className="experience-details">
            {item.highlights.length > 0 && (
              <ul className="experience-highlights">
                {item.highlights.map((text, index) => (
                  <li key={text}>
                    {formatHighlight(text)}
                    {(linkMap.get(index) ?? []).map(project => (
                      <a className="experience-inline-link" key={project.slug} href={projectHref(project.slug, from)}>
                        {t.viewDetail}<ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </li>
                ))}
              </ul>
            )}
            {leftover.length > 0 && (
              <div className="experience-projects">
                <span className="experience-projects-label">{t.relatedProjects}</span>
                <div className="experience-projects-links">
                  {leftover.map(project => (
                    <a className="experience-project-link" key={project.slug} href={projectHref(project.slug, from)}>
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

function highlightAbout(text: string) {
  const terms = /(product marketing initiatives|go-to-market strategies|understanding how a customer’s business operates|operating processes|cross-functional rollouts|产品营销工作|产品推广策略|理解客户的业务模式、增长目标和实际运营约束|流程设计|跨团队推广)/gi;
  return text.split(terms).map((part, index) =>
    index % 2 === 1 ? <span key={index} style={{ color: 'var(--hero-blue)' }}>{part}</span> : part
  );
}

export function HomeContent() {
  const { t, content: { profile, projects, experiences, education } } = useLanguage();
  const visibleProjects = projects.filter(item => !item.placeholder);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const aboutDetailsId = useId();
  const [focusIndex, setFocusIndex] = useState<number | null>(() => {
    const { path } = parseHash(window.location.hash);
    return path.startsWith('experience/') ? Number(path.slice(11)) : null;
  });

  useEffect(() => {
    const applyHash = () => {
      const { path } = parseHash(window.location.hash);
      setFocusIndex(path.startsWith('experience/') ? Number(path.slice(11)) : null);
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);
  return (
    <>
      <section id="about" className="content-section about-section">
        <div className="section-heading">
          <span>01</span>
          <h2>{t.about}</h2>
          <span className="heading-rule" />
        </div>
        <div className="about-paragraphs">
          {profile.about.slice(0, 1).map(text => (
            <p className="intro-paragraph" key={text}>{text}</p>
          ))}
          {profile.about.length > 1 && <>
            <div id={aboutDetailsId} hidden={!aboutExpanded} style={{ marginTop: 16 }}>
              {profile.about.slice(1).map(text => (
                <p className="intro-paragraph" key={text}>{highlightAbout(text)}</p>
              ))}
            </div>
            <button className="disclosure-button about-disclosure" type="button" aria-expanded={aboutExpanded} aria-controls={aboutDetailsId} onClick={() => setAboutExpanded(value => !value)}>
              {aboutExpanded ? t.hideDetails : t.viewDetails}<ChevronDown size={15} aria-hidden="true" />
            </button>
          </>}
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
              {experiences.map((item, index) => item.group === 'bytedance' && (
                <ExperienceRow
                  item={item}
                  projects={projects}
                  experienceIndex={index}
                  focusIndex={focusIndex}
                  key={item.period}
                />
              ))}
            </div>
          </div>
          {experiences.map((item, index) => item.group !== 'bytedance' && (
            <ExperienceRow
              item={item}
              projects={projects}
              experienceIndex={index}
              focusIndex={focusIndex}
              key={item.period}
            />
          ))}
        </div>
      </section>
      <section id="projects" className="content-section">
        <div className="section-heading">
          <span>03</span>
          <h2>{t.projects}</h2>
          <span className="heading-rule" />
        </div>
        <ProjectExplorer projects={visibleProjects} />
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

function BriefShelf({ briefs }: { briefs: NonNullable<Project['research']>['briefs'] }) {
  const [selected, select] = useState<number | null>(null);
  const panel = useId();
  const current = selected === null ? undefined : briefs[selected];
  return (
    <div className="industry-briefs">
      <div className="brief-shelf">
        {briefs.map((brief, index) => (
          <button
            type="button"
            key={index}
            aria-expanded={selected === index}
            aria-controls={panel}
            onClick={event => {
              select(selected === index ? null : index);
              event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
            }}
          >
            {brief.title}
          </button>
        ))}
      </div>
      <article id={panel} hidden={!current} aria-live="polite">
        {current && <>
          <h3>{current.title}</h3>
          <ul>{current.points.map(point => <li key={point}>{point}</li>)}</ul>
        </>}
      </article>
    </div>
  );
}

export function ProjectDetail({ project, from }: { project: Project; from: ReturnContext }) {
  const { t, language, content: { projects } } = useLanguage();
  const parent = projects.find(item => item.slug === project.parentSlug);
  const nextSlug = getNextProjectSlug(project.slug);
  const tocItems: TocItem[] = [
    { id: 'challenge', label: t.challengesSolutions },
    ...(project.model ? [{ id: 'model', label: project.model.tocLabel }] : []),
    { id: 'impact', label: t.outcomes },
    { id: 'reflection', label: t.learned },
  ];
  return (
    <main className="detail-layout" id="main-content" tabIndex={-1}>
      <DetailToc items={tocItems} hashPrefix={`#project/${project.slug}`} />
      <div className="detail-body">
        <BackLink from={from} parentSlug={parent?.slug} />
        <header className="detail-header">
          <div className="detail-meta project-detail-meta">
            <span className="detail-meta-item"><Calendar size={12} aria-hidden="true" /> {t.rolePeriod}: {project.period}</span>
          </div>
          <h1>{project.title}</h1>
          <div className="detail-overview">
            <h2 className="detail-overview-title">{t.overviewLabel}</h2>
            <p className="detail-overview-copy">{project.overviewLead ?? project.summary}</p>
            {project.responsibility ? (
              <p className="detail-overview-role">{project.responsibility}</p>
            ) : null}
            {project.loopSummary ? (
              <p className="detail-overview-role">{project.loopSummary}</p>
            ) : null}
          </div>
        </header>
        <div className="detail-content">
          <section id="challenge">
            <h2>{t.challengesSolutions}</h2>
            {project.context ? <p>{project.context}</p> : null}
            <ChallengeCards key={project.slug} tall={project.tallCards} cards={project.challenges} />
            {project.research && <p className="study-conclusion">{project.research.conclusion}</p>}
          </section>
          {project.model ? (
            <section id="model" className="detail-section-model">
              <ProjectModel model={project.model} />
            </section>
          ) : null}
          <section id="impact">
            <h2>{t.outcomes}</h2>
            <ProjectMetrics items={project.metrics} />
            <p>{project.outcome}</p>
            {project.research && (
              <details className="study-reading">
                <summary>
                  <span>{project.research.reading}</span>
                  <span className="reading-toggle">
                    <span>{language === 'zh' ? '展开' : 'Expand'}</span>
                    <span>{language === 'zh' ? '收起' : 'Collapse'}</span>
                    <ChevronDown size={16} aria-hidden="true" />
                  </span>
                </summary>
                <BriefShelf briefs={project.research.briefs} />
              </details>
            )}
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
            href={parent
              ? projectHref(parent.slug, { type: 'project', slug: project.slug })
              : `#project/${nextSlug}`}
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
                  <li key={text}>{formatHighlight(text)}</li>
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
                  <li key={text}>{formatHighlight(text)}</li>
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

function formatHighlight(text: string) {
  const separator = text.search(/：|:(?=\s)/);
  if (separator < 1) return text;
  return <><strong>{text.slice(0, separator + 1)}</strong>{text.slice(separator + 1)}</>;
}
