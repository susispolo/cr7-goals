"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { eras } from "@/data/eras";
import { useLanguage } from "@/context/LanguageContext";

const TOTAL_GOALS = eras.reduce((sum, era) => sum + era.goalsScored, 0);

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [mounted, setMounted] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let done = false;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (!done) {
            done = true;
            clearInterval(interval);
            setTimeout(() => {
              setIsComplete(true);
              setTimeout(() => onCompleteRef.current(), 500);
            }, 300);
          }
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg"
        >
          {/* Background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-gold rounded-full"
                initial={{
                  x: 100 + (i * 83) % 900,
                  y: 100 + (i * 67) % 600,
                  opacity: 0,
                }}
                animate={{
                  y: [null, -200],
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: 2 + (i % 3),
                  repeat: Infinity,
                  delay: (i * 0.3) % 2,
                }}
              />
            ))}
          </div>

          {/* CR7 Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-8"
          >
            <span className="text-8xl md:text-9xl font-heading font-bold text-gold text-glow-gold">
              CR7
            </span>
          </motion.div>

          {/* Progress bar */}
          <div className="w-48 md:w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          {/* Goal counter */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-gray text-sm tracking-widest"
          >
            {Math.round((progress / 100) * TOTAL_GOALS)} {t.loading.goalsLoaded}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
