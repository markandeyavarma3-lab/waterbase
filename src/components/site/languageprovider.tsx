"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { DEFAULT_LANG, isLang, translate } from "@/lib/i18n";
import type { Lang, MessageKey } from "@/lib/i18n";

const STORAGE_KEY = "wb:lang";

/**
 * The chosen language lives in localStorage, read through useSyncExternalStore
 * (the same pattern as the consent banner): the server always renders English,
 * so there is no hydration mismatch, and a returning visitor's choice applies
 * straight after hydration. Switching re-renders the text in place; there is
 * no reload and no separate URL.
 *
 * Telugu and Devanagari fonts are declared with unicode-range (next/font), so a
 * browser downloads them only once text in that script is on screen: English
 * readers never pay for them.
 */
let listeners: Array<() => void> = [];
// Used only when localStorage is blocked (private mode): the switch still works
// for this visit, it just is not remembered.
let memoryLang: Lang = DEFAULT_LANG;

function subscribe(onChange: () => void) {
  listeners.push(onChange);
  return () => {
    listeners = listeners.filter((l) => l !== onChange);
  };
}

function getSnapshot(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return isLang(v) ? v : DEFAULT_LANG;
  } catch {
    return memoryLang;
  }
}

function getServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: MessageKey) => string;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (key) => translate(DEFAULT_LANG, key),
});

/**
 * `enabled` is false on pages that are not translated yet: they stay English
 * (and `<html lang="en">`) whatever the visitor chose on the homepage, while
 * the choice itself is kept for when they come back.
 */
export function LanguageProvider({ children, enabled = true }: { children: ReactNode; enabled?: boolean }) {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lang = enabled ? stored : DEFAULT_LANG;

  // <html lang> drives the per-script line heights in globals.css and tells
  // screen readers how to pronounce the page. Restored to English on unmount,
  // because only the homepage is translated so far.
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = DEFAULT_LANG;
    };
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    memoryLang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage blocked: getSnapshot falls back to memoryLang.
    }
    listeners.forEach((l) => l());
  }, []);

  const t = useCallback((key: MessageKey) => translate(lang, key), [lang]);

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
