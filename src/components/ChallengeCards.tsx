import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Eye, RotateCcw, RefreshCw, Lightbulb, Wrench } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export interface FlipCardData {
  tag?: string;
  title?: string;
  desc: string;
  solution?: { tag?: string; title?: string; desc?: string; points?: string[] };
}

interface ChallengeCardsProps {
  cards: FlipCardData[];
  tall?: boolean;
}

function ScrollArea({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [flags, setFlags] = useState({ more: false, atEnd: false });

  const measure = () => {
    const el = ref.current;
    if (!el) return;
    const more = el.scrollHeight - el.clientHeight > 6;
    const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
    setFlags(prev => (prev.more === more && prev.atEnd === atEnd ? prev : { more, atEnd }));
  };

  useEffect(() => {
    measure();
  });

  return (
    <div
      ref={ref}
      className={`flip-scroll${flags.more && !flags.atEnd ? ' has-more' : ''}`}
      onScroll={measure}
    >
      {children}
    </div>
  );
}

export function ChallengeCards({ cards, tall = false }: ChallengeCardsProps) {
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState<boolean[]>(() => cards.map(() => false));

  const total = cards.length;
  if (total === 0) return null;

  const explored = flipped.filter(Boolean).length;
  const progress = Math.round((explored / total) * 100);

  const toggle = (index: number) =>
    setFlipped(prev => prev.map((value, i) => (i === index ? !value : value)));
  const revealAll = () => setFlipped(cards.map(() => true));
  const reset = () => setFlipped(cards.map(() => false));
  const allRevealed = explored === total;
  const toggleAll = () => (allRevealed ? reset() : revealAll());

  return (
    <div className="challenge-cards">
      <div className="challenge-cards-toolbar">
        <p className="challenge-cards-hint">{t.challengeLead}</p>
        <div className="challenge-cards-meta">
          <span className="challenge-cards-count">
            {explored} / {total} <span className="challenge-cards-sub">{t.explored}</span>
          </span>
          <span className="challenge-cards-progress" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </span>
          <button
            type="button"
            className="challenge-tool-button"
            onClick={toggleAll}
            aria-pressed={allRevealed}
            title={allRevealed ? t.reset : t.revealAll}
          >
            {allRevealed ? <RotateCcw size={13} aria-hidden="true" /> : <Eye size={13} aria-hidden="true" />}{' '}
            <span>{allRevealed ? t.reset : t.revealAll}</span>
          </button>
        </div>
      </div>
      <div className={`challenge-card-grid${tall ? ' is-tall' : ''}${total === 4 ? ' is-quad' : ''}`}>
        {cards.map((card, index) => (
          <button
            type="button"
            key={card.title ?? card.desc}
            className={`flip-card${flipped[index] ? ' is-flipped' : ''}`}
            aria-pressed={flipped[index]}
            onClick={() => toggle(index)}
          >
            <div className="flip-inner">
              <div className="flip-face flip-front">
                {card.tag && (
                <div className="flip-face-head">
                  <span className="flip-pill">{card.tag}</span>
                  <span className="flip-face-icon" aria-hidden="true"><Lightbulb size={15} /></span>
                </div>
              )}
              {card.title && <h3 className="flip-title">{card.title}</h3>}
                <ScrollArea>
                  <p className="flip-challenge">{card.desc}</p>
                </ScrollArea>
                <span className="flip-foot">
                  <RefreshCw size={13} aria-hidden="true" /> {t.tapToReveal}
                </span>
              </div>
              <div className="flip-face flip-back">
                <div className="flip-face-head">
                  <span className="flip-pill flip-pill-back">{card.solution?.tag ?? t.solutionLabel}</span>
                  <span className="flip-face-icon" aria-hidden="true"><Wrench size={15} /></span>
                </div>
                {card.solution?.title && <h3 className="flip-title">{card.solution.title}</h3>}
                <ScrollArea>
                  {card.solution?.points ? (
                    <>
                      {card.solution.desc && <p className="flip-solution flip-solution-lead">{card.solution.desc}</p>}
                      <ul className="flip-solution-list">
                        {card.solution.points.map(point => <li key={point}>{point}</li>)}
                      </ul>
                    </>
                  ) : (
                    <p className="flip-solution">{card.solution?.desc}</p>
                  )}
                </ScrollArea>
                <span className="flip-foot flip-foot-revealed">{t.solutionRevealed}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
