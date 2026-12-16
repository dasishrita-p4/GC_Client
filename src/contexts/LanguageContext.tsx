import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, type Language } from '../data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (section: keyof typeof translations.en, key: string) => string | string[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('gc_language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'od')) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('gc_language', lang);
  };

  useEffect(() => {
    document.documentElement.lang = language === 'od' ? 'or' : 'en';
    document.documentElement.classList.toggle('font-odia', language === 'od');
  }, [language]);

  const t = (section: keyof typeof translations.en, key: string) => {
    // @ts-ignore - dynamic key access
    return translations[language][section][key] || translations['en'][section][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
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
