import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { appendHashQuery } from '@/data/navigation';
import { useLanguage } from '@/i18n/LanguageContext';

export type TocItem = {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
};

export function DetailToc({ items, hashPrefix, onNavigate }: { items: TocItem[]; hashPrefix: string; onNavigate?: (id: string) => void }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(items[0]?.id ?? '');
  const [indicator, setIndicator] = useState({ top: 0, height: 20, visible: false });
  const navRef = useRef<HTMLElement>(null);
  const locked = useRef<string | null>(null);

  useEffect(() => {
    const ids = items.flatMap(item => [
      item.id,
      ...(item.children ?? []).map(child => child.id),
    ]);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (locked.current) return;
      const offset = window.innerWidth > 760 ? 150 : 80;
      let current = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top - offset <= 0) current = id;
      }
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      if (current) setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const unlock = () => {
      if (!locked.current) return;
      locked.current = null;
      onScroll();
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('wheel', unlock, { passive: true });
    window.addEventListener('touchmove', unlock, { passive: true });
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', unlock);
      window.removeEventListener('touchmove', unlock);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [items]);

  // A single indicator line glides between entries instead of toggling per-item bars.
  useLayoutEffect(() => {
    const measure = () => {
      const button = navRef.current?.querySelector<HTMLElement>(`[data-toc-id="${active}"]`);
      if (!button) return;
      setIndicator({ top: button.offsetTop, height: button.offsetHeight - 12, visible: true });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  const go = (id: string) => {
    const element = document.getElementById(id);
    if (!element) {
      onNavigate?.(id);
      return;
    }
    locked.current = id;
    setActive(id);
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Mirror the prototype's section state in the URL without triggering a route change.
    const nextHash = appendHashQuery(`${hashPrefix}/${id}`);
    if (window.location.hash !== nextHash) {
      window.history.pushState(window.history.state, '', nextHash);
    }
  };

  return (
    <aside className="detail-toc" aria-label={t.toc}>
      <p className="detail-toc-title">{t.toc}</p>
      <nav aria-label={t.toc} ref={navRef}>
        <span
          className="detail-toc-indicator"
          aria-hidden="true"
          style={{
            transform: `translateY(${indicator.top + 6}px)`,
            height: indicator.height,
            opacity: indicator.visible ? 1 : 0,
          }}
        />
        {items.map(item => {
          const children = item.children ?? [];
          const parentActive = active === item.id || children.some(child => child.id === active);
          return (
            <div className="detail-toc-group" key={item.id}>
              <button
                type="button"
                data-toc-id={item.id}
                className={parentActive ? 'is-active' : undefined}
                aria-current={active === item.id ? 'location' : undefined}
                onClick={() => go(item.id)}
              >
                {item.label}
              </button>
              {children.length > 0 && (
                <div className="detail-toc-children">
                  {children.map(child => (
                    <button
                      key={child.id}
                      type="button"
                      data-toc-id={child.id}
                      className={child.id === active ? 'is-active' : undefined}
                      aria-current={child.id === active ? 'location' : undefined}
                      onClick={() => go(child.id)}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
