// src/context/LanguageContext.tsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../locales/translations";
import type { Language } from "../locales/translations";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    // 1. Check URL parameters
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get("lang");
    if (langParam === "vi" || langParam === "en") {
      setLanguageState(langParam);
      localStorage.setItem("lang", langParam);
      return;
    }

    // 2. Check localStorage
    const savedLang = localStorage.getItem("lang");
    if (savedLang === "vi" || savedLang === "en") {
      setLanguageState(savedLang as Language);
      return;
    }

    // 3. Check browser locale
    const browserLang = navigator.language;
    if (browserLang && browserLang.toLowerCase().startsWith("vi")) {
      setLanguageState("vi");
    } else {
      setLanguageState("en");
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("lang", lang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
