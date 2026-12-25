import { PROJECT_GROUPS, PROJECT_ORDER, getProjectNumber } from '@/data/projectGroups';
import { getProjectImage } from '@/data/projectImages';
import type { Project } from '@/data/portfolio';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowRight } from 'lucide-react';
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';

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
  const [stuck, setStuck] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const filterRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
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

  // 吸顶状态：哨兵滚出视口顶部即代表 tab 栏已吸附，用于加底色与分隔线
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      entries => {
        setStuck(!entries[0]?.isIntersecting);
      },
      { rootMargin: '0px', threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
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
    selectTab(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  // 分组信息只由 tab 承担：All 平铺 P1–P9，选中分组只平铺该组 3 行
  const visibleSlugs = active === ALL
    ? PROJECT_ORDER
    : PROJECT_GROUPS.find(group => group.id === active)?.slugs ?? [];
  const visibleRows = visibleSlugs
    .map(slug => projects.find(item => item.slug === slug))
    .filter((item): item is Project => Boolean(item));

  return (
    <>
      <div className="project-filter-sentinel" aria-hidden="true" ref={sentinelRef} />
      <div
        className={`project-filter${stuck ? ' is-stuck' : ''}`}
        role="tablist"
        aria-label={t.projectFilter}
        ref={filterRef}
        onKeyDown={handleKeyDown}
      >
        {tabs.map((tab, index) => (
          <Fragment key={tab.id}>
            {index > 0 && (
              <span className="project-filter-sep" aria-hidden="true">
                →
              </span>
            )}
            <button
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
          </Fragment>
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
        <div className="project-list">
          {visibleRows.map(item => {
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
    </>
  );
}
