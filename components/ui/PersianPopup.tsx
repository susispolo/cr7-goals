"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PersianPopup() {
  const { t, lang, setLang } = useLanguage();
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cr7-lang");
    const popupDismissed = localStorage.getItem("cr7-popup-dismissed");
    if (!saved && !popupDismissed) {
      const timer = setTimeout(() => setShow(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSwitch = () => {
    setLang("fa");
    setShow(false);
    localStorage.setItem("cr7-popup-dismissed", "true");
  };

  const handleClose = () => {
    setShow(false);
    setDismissed(true);
    localStorage.setItem("cr7-popup-dismissed", "true");
  };

  return (
    <AnimatePresence>
      {show && lang === "en" && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 start-6 z-50 max-w-sm"
        >
          <div className="relative bg-bg-alt/95 backdrop-blur-xl border border-gold/20 rounded-2xl p-5 shadow-2xl">
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-3 end-3 p-1 text-gray hover:text-white transition-colors"
              aria-label={t.persianPopup.close}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Content */}
            <div className="pe-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🇮🇷</span>
                <h3 className="text-sm font-heading font-bold text-white">
                  {t.persianPopup.title}
                </h3>
              </div>
              <p className="text-xs text-gray mb-4">
                {t.persianPopup.subtitle}
              </p>
              <button
                onClick={handleSwitch}
                className="w-full py-2.5 px-4 bg-gold/20 hover:bg-gold/30 border border-gold/30 rounded-xl text-gold text-sm font-heading font-semibold transition-all duration-300"
              >
                {t.persianPopup.button}
              </button>
            </div>

            {/* Decorative glow */}
            <div className="absolute -inset-1 rounded-2xl bg-gold/5 blur-xl -z-10" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
