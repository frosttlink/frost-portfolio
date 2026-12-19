import { useRouter } from "next/router";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { type Dictionary, dictionaries, type Language } from "@/data/copy";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [language, setLanguageState] = useState<Language>("pt");

  useEffect(() => {
    const queryLanguage = router.query.lang;
    const storedLanguage = window.localStorage.getItem("frost-lang");

    if (queryLanguage === "pt" || queryLanguage === "en") {
      setLanguageState(queryLanguage);
      return;
    }

    if (storedLanguage === "pt" || storedLanguage === "en") {
      setLanguageState(storedLanguage);
    }
  }, [router.query.lang]);

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
  }, [language]);

  const setLanguage = useCallback(
    (next: Language) => {
      setLanguageState(next);
      window.localStorage.setItem("frost-lang", next);

      const query = { ...router.query };
      if (next === "en") {
        query.lang = "en";
      } else {
        delete query.lang;
      }

      router.replace({ pathname: router.pathname, query }, undefined, {
        shallow: true,
      });
    },
    [router],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "pt" ? "en" : "pt");
  }, [language, setLanguage]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: dictionaries[language],
    }),
    [language, setLanguage, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useI18n must be used inside LanguageProvider");
  }

  return context;
}
