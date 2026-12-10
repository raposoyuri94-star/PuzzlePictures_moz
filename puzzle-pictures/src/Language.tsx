import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { english } from './translations';

type Language = 'pt' | 'en';
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('puzzle-language') === 'en' ? 'en' : 'pt'; }
    catch { return 'pt'; }
  });
  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-MZ' : 'en';
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', language === 'pt'
      ? 'Puzzle Pictures. Fotografia de retrato, moda e casamentos em Moçambique. Veja o portfólio e contacte a agência para marcar uma sessão.'
      : 'Puzzle Pictures. Portrait, fashion and wedding photography in Mozambique. Explore the portfolio and contact us to book a session.');
    try { localStorage.setItem('puzzle-language', language); } catch { /* Language still works without storage. */ }
  }, [language]);
  const t = (text: string) => language === 'en' ? english[text] ?? text : text;
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage requires LanguageProvider');
  return context;
}

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  return <button className="language-switch" type="button"
    aria-label={language === 'pt' ? 'Switch to English' : 'Mudar para português'}
    lang={language === 'pt' ? 'en' : 'pt'}
    onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}>
    {language === 'pt' ? 'English' : 'Português'}
  </button>;
}
