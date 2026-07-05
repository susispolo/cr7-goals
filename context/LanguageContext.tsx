"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { en } from "@/data/translations/en";
import { fa } from "@/data/translations/fa";
import type { Translations } from "@/data/translations/types";

export type Lang = "en" | "fa";
export type Dir = "ltr" | "rtl";

interface LanguageContextValue {
  lang: Lang;
  dir: Dir;
  t: Translations;
  setLang: (lang: Lang) => void;
}

const translations: Record<Lang, Translations> = { en, fa };

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cr7-lang") as Lang | null;
    if (saved === "fa" || saved === "en") {
      setLangState(saved);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = lang === "fa" ? "fa" : "en";
    localStorage.setItem("cr7-lang", lang);
  }, [lang, mounted]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
  }, []);

  const value: LanguageContextValue = {
    lang,
    dir: lang === "fa" ? "rtl" : "ltr",
    t: translations[lang],
    setLang,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
