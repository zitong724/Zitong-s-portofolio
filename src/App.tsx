import { EuBusinessDetail } from '@/components/EuBusinessDetail';
import {
  HomeContent,
  ProjectDetail,
  ResumeView,
} from '@/components/PortfolioViews';
import { parseHash } from '@/data/navigation';
import { useLanguage } from '@/i18n/LanguageContext';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import './portfolio.css';

export default function Page() {
  const { language, t, content: { profile, projects } } = useLanguage();
  const sections = [
    { id: 'about', label: t.about, short: t.aboutShort },
    { id: 'experience', label: t.experience, short: t.experienceShort },
    { id: 'projects', label: t.projects, short: t.projectsShort },
    { id: 'education', label: t.education, short: t.educationShort },
  ];
  const allProjects = projects;
  const [hash, setHash] = useState(() =>
    typeof window === 'undefined' ? '' : window.location.hash.slice(1),
  );
  const [active, setActive] = useState('about');
  const parsed = parseHash(hash);
  const isResume = parsed.path === 'resume';
  const project = parsed.path.startsWith('project/')
    ? allProjects.find(item => item.slug === parsed.path.slice(8).split('/')[0])
    : undefined;
  const isDetail = isResume || !!project;

  useEffect(() => {
    const handleHash = () => {
      setHash(window.location.hash.slice(1));
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    document.title = `${project?.title ?? (isResume ? t.resumeSummary : profile.role)} · ${profile.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', profile.intro);
  }, [project?.title, isResume, t.resumeSummary, profile.role, profile.name, profile.intro]);

  useEffect(() => {
    const caseSection = parsed.section;
    if (caseSection && project) {
      document
        .getElementById(caseSection)
        ?.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else if (isDetail) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (parsed.path.startsWith('projects/'))
      document
        .getElementById('projects')
        ?.scrollIntoView({ behavior: 'instant', block: 'start' });
    else if (parsed.path.startsWith('experience/')) {
      document
        .getElementById(`experience-${parsed.path.slice('experience/'.length)}`)
        ?.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else if (hash)
      document
        .getElementById(hash)
        ?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, [hash, isDetail, project?.slug]);

  useEffect(() => {
    if (isDetail) return;
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-10% 0px -55% 0px', threshold: 0 },
    );
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [isDetail]);

  return (
    <div className="portfolio-app" lang={language === 'zh' ? 'zh-CN' : 'en'}>
      <a className="skip-link" href="#main-content">
        {t.skipContent}
      </a>
      <div className="mobile-header">
        <a href="#about" className="brand-mark" aria-label={t.backHome}>
          <span>{t.portfolio}</span>
        </a>
        <div className="mobile-actions">
          <a className="text-link" href="#resume">
            {t.resume} <ArrowUpRight size={15} />
          </a>
          <LanguageSwitch compact />
        </div>
      </div>
      {isDetail && <div className="floating-language"><LanguageSwitch /></div>}
      {project ? (
        project.slug === 'eu-business-zero-to-one' ? (
          <EuBusinessDetail project={project} from={parsed.from} />
        ) : (
          <ProjectDetail project={project} from={parsed.from} />
        )
      ) : isResume ? (
        <ResumeView />
      ) : (
        <div className="portfolio-layout">
          <header className="profile-sidebar">
            <div>
              <h1>{profile.name}</h1>
              <h2>
                {profile.roleLines.map(line => (
                  <span className="profile-role-line" key={line}>{line}</span>
                ))}
              </h2>
              <p className="profile-support">
                {t.sectors}
                <br />
                {t.regions}
              </p>
              <nav className="section-nav" aria-label={t.navigation}>
                {sections.map(section => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={active === section.id ? 'active' : ''}
                    aria-current={
                      active === section.id ? 'location' : undefined
                    }
                  >
                    <span className="nav-line" />
                    <span className="nav-full">{section.label}</span>
                    <span className="nav-short">{section.short}</span>
                  </a>
                ))}
              </nav>
            </div>
            <div className="sidebar-bottom">
              <div className="sidebar-links" aria-label={t.contact}>
                <a className="sidebar-link" href="#resume">
                  {t.resume} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
              <a className="sidebar-link" href="mailto:zitong_wang724@163.com" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, overflowWrap: 'anywhere' }}>
                <Mail size={14} aria-hidden="true" /> zitong_wang724@163.com
              </a>
              <LanguageSwitch />
            </div>
          </header>
          <main className="main-column" id="main-content" tabIndex={-1}>
            <HomeContent />
          </main>
        </div>
      )}
    </div>
  );
}
