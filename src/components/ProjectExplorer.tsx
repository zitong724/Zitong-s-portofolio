import { PROJECT_GROUPS, getProjectNumber } from '@/data/projectGroups';
import { getProjectImage } from '@/data/projectImages';
import type { Project } from '@/data/portfolio';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowRight } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';

/** 「全部」筛选值；其余取值等于 PROJECT_GROUPS 的 group.id */
const ALL = 'all';

function groupSlugMatch(hash: string): string | null {
  const match = hash.replace(/^#/, '').match(/^projects\/([a-z0-9-]+)$/);
  if (!match) return null;
  return PROJECT_GROUPS.some(group => group.id === match[1]) ? match[1] : null;
}

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const { language, t } = useLanguage();
  const [active, setActive] = useState<string>(ALL);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const filterRef = useRef<HTMLDivElement>(null);
  const anchorTop = useRef<number | null>(null);

  const tabs = [
    { id: ALL, label: t.allGroups },
    ...PROJECT_GROUPS.map(group => ({ id: group.id, label: group.name[language] })),
  ];

  // 可选的深链接：#projects/<groupId> 直接定位到对应分组
  useEffect(() => {
    const applyHash = () => {
      const id = groupSlugMatch(window.location.hash);
      if (id) setActive(id);
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const selectTab = (id: string) => {
    if (id === active) return;
    anchorTop.current = filterRef.current?.getBoundingClientRect().top ?? null;
    setActive(id);
  };

  // 切换后把「#projects 标题」附近的位置钉住，避免内容变短导致整页上跳
  useLayoutEffect(() => {
    if (anchorTop.current === null) return;
    const top = filterRef.current?.getBoundingClientRect().top;
    if (typeof top === 'number') {
      const delta = top - anchorTop.current;
      if (Math.abs(delta) > 1) window.scrollBy(0, delta);
    }
    anchorTop.current = null;
  }, [active]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = tabs.findIndex(tab => tab.id === active);
    let next = current;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    const target = tabs[next].id;
    selectTab(target);
    tabRefs.current[next]?.focus();
  };

  const visibleGroups = active === ALL ? PROJECT_GROUPS : PROJECT_GROUPS.filter(group => group.id === active);

  return (
    <>
      <div className="project-filter" role="tablist" aria-label={t.projectFilter} ref={filterRef} onKeyDown={handleKeyDown}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`project-tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls="projects-panel"
            tabIndex={active === tab.id ? 0 : -1}
            ref={element => {
              tabRefs.current[index] = element;
            }}
            onClick={() => selectTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        className="project-panel"
        key={active}
        id="projects-panel"
        role="tabpanel"
        aria-labelledby={`project-tab-${active}`}
        tabIndex={-1}
      >
        <div className={`project-groups${active === ALL ? '' : ' is-filtered'}`}>
          {visibleGroups.map(group => {
            const groupProjects = group.slugs
              .map(slug => projects.find(item => item.slug === slug))
              .filter((item): item is Project => Boolean(item));
            if (groupProjects.length === 0) return null;
            return (
              <div className="project-group" key={group.id}>
                {active === ALL && (
                  <>
                    <div className="project-group-head">
                      <span className="project-group-index">
                        {String(PROJECT_GROUPS.findIndex(item => item.id === group.id) + 1).padStart(2, '0')}
                      </span>
                      <h3 className="project-group-title">{group.name[language]}</h3>
                      <span className="project-group-rule" />
                    </div>
                    <p className="project-group-desc">{group.description[language]}</p>
                  </>
                )}
                <div className="project-list">
                  {groupProjects.map(item => {
                    const number = getProjectNumber(item.slug) - 1;
                    const image = getProjectImage(item.slug, language);
                    return (
                      <a
                        className="project-row"
                        key={item.slug}
                        href={`#project/${item.slug}`}
                        aria-labelledby={`project-title-${item.slug}`}
                      >
                        <div className={`project-cover ${image ? 'project-cover-image' : `project-cover-${number % 3}`}`} aria-hidden="true">
                          {image ? (
                            <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
                          ) : (
                            <span className="project-cover-number">P{number + 1}</span>
                          )}
                        </div>
                        <div className="project-body">
                          <h3 id={`project-title-${item.slug}`} className={image?.hasTitle ? 'visually-hidden' : undefined}>
                            {item.title}
                          </h3>
                          <p className="row-copy">{item.summary}</p>
                          <ul className="tags" aria-label={t.focusAreas}>
                            {item.tags.map(tag => <li key={tag}>{tag}</li>)}
                          </ul>
                          <span className="read-case">
                            {t.viewProject} <ArrowRight size={15} />
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
