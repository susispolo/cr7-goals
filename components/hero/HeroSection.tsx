"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { eras } from "@/data/eras";
import { onGoalUpdate } from "@/lib/goalUpdater";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";

const TOTAL_GOALS = eras.reduce((sum, era) => sum + era.goalsScored, 0);

export default function HeroSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [totalGoals, setTotalGoals] = useState(TOTAL_GOALS);

  // Listen for live goal updates
  useEffect(() => {
    const unsub = onGoalUpdate((event) => {
      if (event.type === "goal_added") {
        setTotalGoals(event.totalGoals);
      }
    });
    return unsub;
  }, []);

  const goalsToGo = 1000 - totalGoals;
  const progressPercent = (totalGoals / 1000) * 100;

  const scrollToStats = () => {
    document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
      <section
        ref={sectionRef}
        className="relative min-h-screen flex items-center overflow-hidden"
        aria-label="Hero section - Career goals counter"
      >
      {/* Full screen background photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/real bicycle.webp"
          alt="Cristiano Ronaldo - Bicycle Kick"
          fill
          className="object-cover transition-all duration-700"
          style={{
            objectPosition: "center 30%",
            filter: isHovering ? "blur(10px) brightness(0.3)" : "brightness(0.45)",
          }}
          sizes="100vw"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-screen flex items-center justify-end pe-8 md:pe-16 lg:pe-24">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-end"
        >
          {/* CR7 Label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-white/40 text-sm tracking-[0.5em] uppercase font-heading font-semibold mb-4"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Goal counter - hover target for blur */}
          <div
            className="inline-block cursor-pointer"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onClick={scrollToStats}
          >
            <div className="flex items-baseline justify-end gap-2">
              <span
                className={`font-heading font-bold leading-none text-white transition-all duration-500 ${
                  isHovering
                    ? "text-[140px] md:text-[180px] lg:text-[220px]"
                    : "text-[100px] md:text-[140px] lg:text-[180px]"
                }`}
                style={{
                  textShadow: isHovering
                    ? "0 0 60px rgba(212,175,55,0.8), 0 0 120px rgba(212,175,55,0.4)"
                    : "0 0 30px rgba(212,175,55,0.3)",
                }}
              >
                {totalGoals}
              </span>
            </div>
          </div>

          {/* Label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-white/40 text-lg md:text-xl tracking-[0.4em] uppercase font-heading font-medium mt-2"
          >
            {t.hero.careerGoals}
          </motion.p>

          {/* Road to 1000 */}
          <div className="mt-8 max-w-xs ms-auto">
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ delay: 1.2, duration: 2, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-white/30 to-gold rounded-full"
              />
            </div>
            <p className="text-white/20 text-xs mt-3 text-end">
              {goalsToGo} {t.hero.goalsToGo}
            </p>
          </div>

          {/* Click hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovering ? 0.6 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-gold text-xs mt-6 tracking-wider uppercase font-heading"
          >
            {t.hero.clickToView}
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-white/30 tracking-[0.3em] uppercase">{t.hero.scroll}</span>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="text-white/30">
            <path d="M10 4V16M10 16L4 10M10 16L16 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
