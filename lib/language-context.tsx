"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { type Lang, translations, type Translations } from "./i18n";

const STORAGE_KEY = "advisorai_lang";

type LanguageContextValue = {
  lang: Lang;
  t: Translations;
  toggle: () => void;
};

// Russian is the default because the customers are in Kazakhstan: the server
// renders Russian, so that is what a crawler indexes and what a link preview
// in WhatsApp or Telegram shows. English stays a click away in the header for
// whoever wants it, and the choice is remembered.
//
// There is deliberately no detection by browser locale: in Astana an
// English-language Windows with a Russian-speaking owner is common, so
// guessing from the locale would switch the site away from the language the
// visitor actually reads.
const DEFAULT_LANG: Lang = "ru";

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  t: translations[DEFAULT_LANG] as Translations,
  toggle: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (stored === "en" || stored === "ru") setLang(stored);
    } catch {}
  }, []);

  // The server renders lang="ru"; a visitor who has chosen English is only
  // known once the page is interactive, so the attribute is corrected here --
  // that is what a screen reader reads the page with. Giving each language a
  // URL of its own is a bigger change than one attribute.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function toggle() {
    setLang((prev) => {
      const next: Lang = prev === "en" ? "ru" : "en";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
      return next;
    });
  }

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
