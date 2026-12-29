import { PROJECT_GROUPS, PROJECT_ORDER, getProjectNumber } from '@/data/projectGroups';
import { projectHref } from '@/data/navigation';
import { getProjectImage } from '@/data/projectImages';
import type { Project } from '@/data/portfolio';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

/** Headline images were exported with legacy text. Render the canonical project title
 * in HTML over the left text area so the image and detail heading never drift apart. */
const CANONICAL_COVER_TITLES = new Set([
  'seller-outreach-system',
  'ai-ops-workflow-migration',
  'customer-service-im-chatbot',
  'product-delist-gtm',
  'apac-inbound-voc',
  'eu-business-zero-to-one',
  'budget-planning-tools',
]);

/** 「全部」筛选值；其余取值等于 PROJECT_GROUPS 的 group.id */
const ALL = 'all';

/** 站点顶部固定导航占用的高度（首页当前无固定顶栏，留 0 以便日后加入时统一扣减） */
const SITE_TOP_OFFSET = 0;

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
    setActive(id);
  };

  // 切换后（列表已更新）把「精选项目」区块顶部滚回视口顶部：
  // 仅当区块顶部已滚出视口上方时才滚，避免在顶部点 tab 时抖动
  useEffect(() => {
    const section = filterRef.current?.closest('section');
    if (!section) return;
    const frame = requestAnimationFrame(() => {
      const top = section.getBoundingClientRect().top;
      if (top >= -1) return;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, window.scrollY + top - SITE_TOP_OFFSET),
        behavior: reduced ? 'auto' : 'smooth',
      });
    });
    return () => cancelAnimationFrame(frame);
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
        <div className="project-list">
          {visibleRows.map(item => {
            const number = getProjectNumber(item.slug) - 1;
            const image = getProjectImage(item.slug, language);
            return (
              <a
                className="project-row"
                key={item.slug}
                href={projectHref(item.slug, { type: 'projects', group: active === ALL ? null : active })}
                aria-labelledby={`project-title-${item.slug}`}
              >
                <div className={`project-cover ${image ? 'project-cover-image' : `project-cover-${number % 3}`}`} aria-hidden="true">
                  {image ? (
                    <>
                      <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
                      {language === 'en' && CANONICAL_COVER_TITLES.has(item.slug) && (
                        <div className="project-cover-title-mask" aria-hidden="true">
                          <span>{item.title}</span>
                        </div>
                      )}
                    </>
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
