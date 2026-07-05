"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedCounter from "@/components/stats/AnimatedCounter";
import MotionText from "@/components/ui/MotionText";
import Image from "next/image";
import { eras } from "@/data/eras";
import { useLanguage } from "@/context/LanguageContext";

const TOTAL_GOALS = eras.reduce((sum, era) => sum + era.goalsScored, 0);

const goalsByMinuteData = [
  { minute: "0-15", goals: 78 },
  { minute: "16-30", goals: 108 },
  { minute: "31-45", goals: 132 },
  { minute: "46-60", goals: 148 },
  { minute: "61-75", goals: 178 },
  { minute: "76-90+", goals: 331 },
];

const goalsByBodyPartData = [
  { nameKey: "rightFoot" as const, value: 630, color: "#d4af37" },
  { nameKey: "leftFoot" as const, value: 185, color: "#64748b" },
  { nameKey: "header" as const, value: 157, color: "#10b981" },
];

const goalsByCompetitionData = [
  { competitionKey: "laLiga" as const, goals: 311, color: "#FEBE10", club: "Real Madrid" },
  { competitionKey: "international" as const, goals: 145, color: "#006600", club: "Portugal" },
  { competitionKey: "championsLeague" as const, goals: 140, color: "#1a237e", club: "Multiple" },
  { competitionKey: "premierLeague" as const, goals: 103, color: "#DA291C", club: "Man United" },
  { competitionKey: "saudiProLeague" as const, goals: 102, color: "#FFD700", club: "Al Nassr" },
  { competitionKey: "serieA" as const, goals: 81, color: "#212121", club: "Juventus" },
];

export default function StatsSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const mainStats = [
    { label: t.stats.totalGoals, value: TOTAL_GOALS, suffix: "", color: "#d4af37" },
    { label: t.stats.assists, value: 261, suffix: "", color: "#ffffff" },
    { label: t.stats.hatTricks, value: 66, suffix: "", color: "#d4af37" },
    { label: t.stats.penalties, value: 183, suffix: "/219", color: "#ffffff" },
    { label: t.stats.freeKicks, value: 65, suffix: "", color: "#d4af37" },
    { label: t.stats.appearances, value: 1328, suffix: "", color: "#ffffff" },
  ];

  const maxGoalsByMinute = Math.max(...goalsByMinuteData.map((d) => d.goals));
  const maxCompetitionGoals = Math.max(...goalsByCompetitionData.map((d) => d.goals));
  const totalBodyPart = goalsByBodyPartData.reduce((s, d) => s + d.value, 0);

  return (
    <section
      ref={ref}
      id="stats"
      className="relative min-h-screen py-20 bg-bg overflow-hidden"
      aria-label="Career statistics"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6"
          >
            <span className="text-xs tracking-wider uppercase font-heading text-white/60">{t.stats.badge}</span>
          </motion.div>
          <MotionText
            as="h2"
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-4"
          >
            {t.stats.heading}
          </MotionText>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            {t.stats.description}
          </p>
        </div>

        {/* Main stats row */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-20">
          {mainStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: i * 0.06 }}
              className="text-center py-6"
            >
              <AnimatedCounter
                to={stat.value}
                duration={2}
                suffix={stat.suffix}
                className="text-3xl md:text-4xl font-heading font-bold"
                style={{ color: stat.color }}
                isInView={isInView}
              />
              <p className="text-[10px] text-white/30 mt-2 tracking-[0.2em] uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Goals by Match Minute - Vertical bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h3 className="text-sm font-heading text-white/60 tracking-wider uppercase mb-8">
            {t.stats.goalsByMinute}
          </h3>
          <div className="flex items-end justify-between gap-4 h-64" role="img" aria-label="Bar chart showing goals scored by match minute intervals">
            {goalsByMinuteData.map((item, i) => {
              const heightPercent = (item.goals / maxGoalsByMinute) * 100;
              return (
                <div key={item.minute} className="flex-1 flex flex-col items-center h-full">
                  <div className="flex-1 flex items-end w-full">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={isInView ? { height: `${heightPercent}%` } : { height: 0 }}
                      transition={{ delay: 0.4 + i * 0.08, duration: 0.8, ease: "easeOut" }}
                      className="w-full rounded-t-sm relative group"
                      style={{
                        background: i < 3
                          ? "linear-gradient(to top, rgba(255,255,255,0.1), rgba(255,255,255,0.15))"
                          : "linear-gradient(to top, rgba(212,175,55,0.4), rgba(212,175,55,0.6))",
                      }}
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] text-white/50 font-heading">
                        {item.goals}
                      </div>
                    </motion.div>
                  </div>
                  <span className="text-[10px] text-white/30 mt-3 whitespace-nowrap">{item.minute}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Two column layout for body part and competition */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Goals by Body Part */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-sm font-heading text-white/60 tracking-wider uppercase mb-8">
              {t.stats.goalsByBodyPart}
            </h3>
            <div className="space-y-8" role="img" aria-label="Goals scored by body part breakdown">
              {goalsByBodyPartData.map((item, i) => {
                const pct = (item.value / totalBodyPart) * 100;
                return (
                  <div key={item.nameKey}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-white/60">{t.stats[item.nameKey]}</span>
                      <span className="text-sm font-heading text-white/80">{item.value}</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${pct}%` } : { width: 0 }}
                        transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                        className="h-full rounded-full"
                        style={{ background: item.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Goals by Competition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-sm font-heading text-white/60 tracking-wider uppercase mb-8">
              {t.stats.goalsByCompetition}
            </h3>
            <div className="space-y-5" role="img" aria-label="Goals scored by competition breakdown">
              {goalsByCompetitionData.map((item, i) => {
                const pct = (item.goals / maxCompetitionGoals) * 100;
                return (
                  <div key={item.competitionKey}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-white/50">{t.stats[item.competitionKey]}</span>
                      <span className="text-xs font-heading text-white/70">{item.goals}</span>
                    </div>
                    <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${pct}%` } : { width: 0 }}
                        transition={{ delay: 0.7 + i * 0.06, duration: 0.8 }}
                        className="h-full rounded-full"
                        style={{ background: item.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Era breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-sm font-heading text-white/60 tracking-wider uppercase mb-8">
            {t.stats.goalsByClubEra}
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {eras.filter(e => e.slug !== "portugal").map((era, i) => (
              <motion.div
                key={era.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.9 + i * 0.06 }}
                className="group relative"
              >
                <div className="relative rounded-xl overflow-hidden aspect-[3/4]">
                  <Image
                    src={era.image || "/images/celebration.jpg"}
                    alt={era.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    style={{ objectPosition: "center center" }}
                    sizes="150px"
                    loading="lazy"
                    quality={75}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
                    <span className="text-lg font-heading font-bold" style={{ color: era.color }}>
                      {era.goalsScored}
                    </span>
                    <p className="text-[8px] text-white/40 leading-tight mt-0.5">
                      {(() => {
                        const eraT = (t.eras as Record<string, { name: string } | string>)[era.slug];
                        return eraT && typeof eraT === "object" && "name" in eraT ? eraT.name : era.name;
                      })()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
