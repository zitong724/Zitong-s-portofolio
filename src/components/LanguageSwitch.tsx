import { Globe2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function LanguageSwitch({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className={`language-switch${compact ? ' language-switch-compact' : ''}`} role="group" aria-label={t.language}>
      {!compact && <Globe2 size={15} aria-hidden="true" />}
      <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
      <span className="language-divider" aria-hidden="true" />
      <button type="button" lang="zh-CN" aria-label="中文" aria-pressed={language === 'zh'} onClick={() => setLanguage('zh')}>中文</button>
    </div>
  );
}
