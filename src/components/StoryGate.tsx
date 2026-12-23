import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

/**
 * Shared open/close state for the collapsed case-study body.
 * Deep links such as #project/slug/challenge open the story automatically.
 */
export function useStoryGate(slug: string) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const prefix = `#project/${slug}/`;
    if (!window.location.hash.startsWith(prefix)) {
      setOpen(false);
      return;
    }
    const id = window.location.hash.slice(prefix.length);
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }));
  }, [slug]);

  const openAt = (id: string) => {
    if (open) return;
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const next = `#project/${slug}/${id}`;
      if (window.location.hash !== next) {
        window.history.pushState(window.history.state, '', next);
      }
    }));
  };

  const collapse = () => {
    setOpen(false);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelector('.story-gate')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
  };

  return { open, openAt, collapse };
}

export function StoryGate({ outline, onOpen }: { outline: string[]; onOpen: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="story-gate">
      <p className="story-gate-outline">{outline.join(' · ')}</p>
      <button
        type="button"
        className="story-gate-button"
        onClick={onOpen}
        aria-expanded={false}
        aria-controls="story-body"
      >
        {t.readStory}
        <ChevronDown size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

export function StoryEnd({ onCollapse }: { onCollapse: () => void }) {
  const { t } = useLanguage();
  return (
    <button type="button" className="story-collapse" onClick={onCollapse}>
      <ChevronUp size={14} aria-hidden="true" /> {t.closeStory}
    </button>
  );
}
