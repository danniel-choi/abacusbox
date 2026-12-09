"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  localeLabels,
  translate,
  isLocale,
  type Locale,
  type TranslationKey
} from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children, initialLocale = DEFAULT_LOCALE }: { children: ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    const pathLocale = window.location.pathname.split("/").filter(Boolean)[0];
    const routeLocale = isLocale(pathLocale) ? pathLocale : null;
    const nextLocale = initialLocale !== DEFAULT_LOCALE
      ? initialLocale
      : routeLocale || (isLocale(storedLocale) ? storedLocale : DEFAULT_LOCALE);

    // Older versions used ?lang=... for a client-only preference. Remove that
    // parameter so language variants do not become separate crawlable URLs.
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    }

    const timer = window.setTimeout(() => setLocaleState(nextLocale), 0);
    return () => window.clearTimeout(timer);
  }, [initialLocale]);

  useEffect(() => {
    document.documentElement.lang = localeLabels[locale].htmlLang;
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale: setLocaleState,
      t: (key) => translate(locale, key)
    }),
    [locale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
