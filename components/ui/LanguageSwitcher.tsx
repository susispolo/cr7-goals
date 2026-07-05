"use client";
import { motion } from "framer-motion";
import { useLanguage, Lang } from "@/context/LanguageContext";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-2 p-1.5 bg-white/5 rounded-full border border-white/10">
      {(["en", "fa"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`relative px-8 py-2.5 text-sm font-heading font-semibold rounded-full transition-colors duration-200 ${
            lang === l ? "text-bg" : "text-gray hover:text-white"
          }`}
        >
          {lang === l && (
            <motion.div
              layoutId="lang-pill"
              className="absolute inset-0 bg-gold rounded-full"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">
            {l === "en" ? "English" : "فارسی"}
          </span>
        </button>
      ))}
    </div>
  );
}
