import { useEffect, useMemo, useState } from "react";
import LanguageContext from "./LanguageContextCore";
import { hindiTranslations } from "./LanguageContext";

const STORAGE_KEY = "ruralcare-language";

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
    return savedLanguage === "hi" ? "hi" : "en";
  });

  const setLanguage = (nextLanguage) => {
    const normalizedLanguage = nextLanguage === "hi" ? "hi" : "en";
    window.localStorage.setItem(STORAGE_KEY, normalizedLanguage);
    setLanguageState(normalizedLanguage);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: (text) => language === "hi" ? (hindiTranslations[text] || text) : text,
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
