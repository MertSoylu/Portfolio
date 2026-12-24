import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { local } from '../utils/storage';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = local.get('language');
    if (saved === 'tr' || saved === 'en') return saved;
    return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en';
  });

  const previousLanguage = useRef(language);

  useEffect(() => {
    local.set('language', language);
    document.documentElement.lang = language === 'tr' ? 'tr' : 'en';
    document.documentElement.setAttribute('data-lang', language);

    if (previousLanguage.current === language) return undefined;
    previousLanguage.current = language;
    document.body.classList.add('lang-switching');
    const timeout = setTimeout(() => {
      document.body.classList.remove('lang-switching');
    }, 280);

    return () => clearTimeout(timeout);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  return (
    <LanguageContext.Provider value={{ language, isTurkish: language === 'tr', toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
