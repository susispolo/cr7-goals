"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import MotionText from "@/components/ui/MotionText";
import Image from "next/image";
import { trophies } from "@/data/trophies";
import { useLanguage } from "@/context/LanguageContext";

export default function TrophiesSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const totalTrophies = trophies.reduce((sum, tr) => sum + (tr.count || 1), 0);

  const clubGroups = [
    { name: "Sporting CP", tName: t.trophies.sportingCP, color: "#00A651" },
    { name: "Manchester United", tName: t.trophies.manchesterUnited, color: "#DA291C" },
    { name: "Real Madrid", tName: t.trophies.realMadrid, color: "#FEBE10" },
    { name: "Juventus", tName: t.trophies.juventus, color: "#FFFFFF" },
    { name: "Al Nassr", tName: t.trophies.alNassr, color: "#FFD700" },
    { name: "Portugal", tName: t.trophies.portugal, color: "#006600" },
    { name: "Individual", tName: t.trophies.individual, color: "#FFD700" },
  ];

  return (
    <section
      ref={ref}
      id="trophies"
      className="relative min-h-screen py-20 bg-gradient-to-b from-bg via-bg-alt to-bg overflow-hidden"
      aria-label="Trophy cabinet"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6"
          >
            <span className="text-xs tracking-wider uppercase font-heading text-white/60">{t.trophies.honours}</span>
          </motion.div>
          <MotionText
            as="h2"
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-4"
          >
            {t.trophies.heading}
          </MotionText>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            {t.trophies.description(totalTrophies)}
          </p>
        </div>

        {/* Trophy grid grouped by club */}
        {clubGroups.map((club) => {
          const clubTrophies = trophies.filter((tr) => tr.club === club.name);
          if (clubTrophies.length === 0) return null;

          return (
            <div key={club.name} className="mb-12">
              {/* Club header */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                className="flex items-center gap-3 mb-6"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: club.color }}
                />
                <h3 className="text-xl font-heading font-bold text-white">
                  {club.tName}
                </h3>
                <div className="flex-1 h-px bg-white/10" />
              </motion.div>

              {/* Trophy cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {clubTrophies.map((trophy, i) => (
                  <motion.div
                    key={trophy.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                    className="group"
                  >
                    <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-white/5 border border-white/5 group-hover:border-white/15 transition-all duration-500">
                      <Image
                        src={trophy.image}
                        alt={trophy.name}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:blur-sm group-hover:brightness-50"
                        style={{ objectPosition: "center center" }}
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                        loading="lazy"
                        quality={75}
                      />

                      {/* Hover overlay with count */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {trophy.count && trophy.count > 0 && (
                          <div className="flex items-baseline gap-1">
                            <span className="text-4xl md:text-5xl font-heading font-bold text-white drop-shadow-2xl">
                              {trophy.count}
                            </span>
                            <span className="text-sm text-white/60 font-heading">
                              {trophy.count === 1 ? t.trophies.title : t.trophies.titles}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Trophy name */}
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                        <p className="text-white/80 text-[10px] sm:text-xs font-heading font-medium text-center leading-tight">
                          {trophy.name}
                        </p>
                        {(trophy.years || trophy.year) && (
                          <p className="text-white/40 text-[9px] sm:text-[10px] text-center mt-0.5">
                            {trophy.years || trophy.year}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
