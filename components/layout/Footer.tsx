"use client";

import { motion } from "framer-motion";
import ShareButton from "@/components/ui/ShareButton";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 bg-bg border-t border-white/5" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-3xl font-heading font-bold text-gold"
          >
            CR7
          </motion.div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-gray">
            <a href="#" className="hover:text-white transition-colors">
              {t.footer.home}
            </a>
            <a href="#journey" className="hover:text-white transition-colors">
              {t.footer.journey}
            </a>
            <a href="#stats" className="hover:text-white transition-colors">
              {t.footer.stats}
            </a>
            <a href="#records" className="hover:text-white transition-colors">
              {t.footer.records}
            </a>
          </div>

          {/* Share */}
          <ShareButton
            title={t.footer.shareTitle}
            text={t.footer.shareText}
          />
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-gray/50">
            {t.footer.disclaimer}
          </p>
          <p className="text-xs text-gray/50 mt-1">
            {t.footer.affiliate} &copy; {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
