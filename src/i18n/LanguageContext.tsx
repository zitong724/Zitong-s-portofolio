import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import * as englishPortfolio from '@/data/portfolio';
import * as englishEu from '@/data/euBusiness';
import * as chinesePortfolio from '@/data/portfolio.zh';
import * as chineseEu from '@/data/euBusiness.zh';
import { chineseLabels, englishLabels, type Labels } from './labels';

export type Language = 'en' | 'zh';
const englishContent = { ...englishPortfolio, ...englishEu };
type Content = typeof englishContent;
const contents: Record<Language, Content> = {
  en: englishContent,
  zh: { ...chinesePortfolio, ...chineseEu },
};
const storageKey = 'portfolio-language';

function initialLanguage(): Language {
  try {
    return window.localStorage.getItem(storageKey) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

interface LanguageValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Labels;
  content: Content;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // 即使浏览器禁用本地存储，当前页面仍可切换语言。
    }
  }, [language]);
  const value = useMemo(() => ({
    language, setLanguage,
    t: language === 'zh' ? chineseLabels : englishLabels,
    content: contents[language],
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('LanguageProvider is required');
  return value;
}
