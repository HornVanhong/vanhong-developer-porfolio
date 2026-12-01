"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

import { LOCALE_COOKIE, localeMeta, type Locale } from "@/i18n/config";
import { getContent, type Content } from "@/i18n/content";
import { dictionaries, type Dictionary } from "@/i18n/dictionaries";

interface I18nValue {
  locale: Locale;
  /** UI strings */
  t: Dictionary;
  /** Localised portfolio content */
  data: Content;
  /** Switch language instantly, without a page load. */
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nValue | null>(null);

/**
 * Each locale is still prerendered at /en, /km and /ko (for SEO and first load),
 * but switching happens entirely in the browser: all text comes from this context,
 * so changing it re-renders the page in place. Only the URL, <html lang>, the tab
 * title and the remembered-choice cookie are updated alongside.
 */
export function I18nProvider({ locale: initial, children }: { locale: Locale; children: React.ReactNode }) {
  const [override, setOverride] = useState<Locale | null>(null);
  const locale = override ?? initial;

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      setOverride(next);
      const root = document.documentElement;
      root.lang = localeMeta[next].htmlLang;
      document.title = dictionaries[next].meta.title;
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      // replaceState integrates with the Next.js router without triggering a navigation.
      window.history.replaceState(window.history.state, "", `/${next}${window.location.hash}`);
    },
    [locale],
  );

  const value = useMemo(
    () => ({ locale, t: dictionaries[locale], data: getContent(locale), setLocale }),
    [locale, setLocale],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
