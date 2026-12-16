import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations, type Language } from '../data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (section: keyof typeof translations.en, key: string) => string | string[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Read before the first render, so Odia readers do not see a flash of English.
function savedLanguage(): Language {
  try {
    return localStorage.getItem('gc_language') === 'od' ? 'od' : 'en';
  } catch {
    return 'en';
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(savedLanguage);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('gc_language', lang);
    } catch {
      // Storage can be blocked. The choice still applies until the page is closed.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'od' ? 'or' : 'en';
    document.documentElement.classList.toggle('font-odia', language === 'od');
  }, [language]);

  const t = useCallback(
    (section: keyof typeof translations.en, key: string) => {
      // @ts-ignore - dynamic key access
      return translations[language][section][key] || translations['en'][section][key] || key;
    },
    [language],
  );

  // A stable value, so components re-render only when the language really changes.
  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
