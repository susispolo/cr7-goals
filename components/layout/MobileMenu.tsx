"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.journey, href: "#journey" },
    { label: t.nav.stats, href: "#stats" },
    { label: t.nav.records, href: "#records" },
  ];

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mobile-menu-overlay"
        >
          {/* Close button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute top-6 end-6 p-2 text-gray hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </motion.button>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-heading font-bold text-gold text-glow-gold mb-8"
          >
            CR7
          </motion.div>

          {/* Nav links */}
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                onClick={handleLinkClick}
                className="text-2xl font-heading font-semibold text-gray hover:text-gold transition-colors tracking-wider uppercase"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          {/* Goal count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-gray/50 text-sm tracking-widest"
          >
            {t.mobileMenu.careerGoals}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
