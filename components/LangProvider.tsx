"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  getCopy,
  type Copy,
  type Lang,
} from "@/lib/i18n";

interface LangContextValue {
  lang: Lang;
  copy: Copy;
  setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextValue | null>(null);

/** Salin pilihan bahasa ke cookie supaya render server (metadata/OG) ikut. */
function writeLangCookie(lang: Lang): void {
  document.cookie = `${LANG_STORAGE_KEY}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

function readLangCookie(): string | null {
  const prefix = `${LANG_STORAGE_KEY}=`;
  const hit = document.cookie.split("; ").find((c) => c.startsWith(prefix));
  return hit ? decodeURIComponent(hit.slice(prefix.length)) : null;
}

export function LangProvider({
  children,
  initialLang = DEFAULT_LANG,
}: {
  children: React.ReactNode;
  /** Bahasa dari cookie `booking.lang` (render server), agar HTML awal sesuai pilihan. */
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "id" || stored === "en") {
      setLangState(stored);
      if (readLangCookie() !== stored) writeLangCookie(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
    writeLangCookie(next);
  }, []);

  return (
    <LangContext.Provider value={{ lang, copy: getCopy(lang), setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) {
    return { lang: DEFAULT_LANG, copy: getCopy(DEFAULT_LANG), setLang: () => {} };
  }
  return ctx;
}
