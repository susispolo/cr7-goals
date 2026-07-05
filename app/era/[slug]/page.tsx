"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { eras } from "@/data/eras";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/stats/AnimatedCounter";
import MotionText from "@/components/ui/MotionText";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function EraPage() {
  const params = useParams();
  const slug = params.slug as string;
  const era = eras.find((e) => e.slug === slug);
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const eraT: any = era ? (t.eras as any)[era.slug] : undefined;

  if (!era) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-center">
          <h1 className="text-4xl font-heading font-bold text-white mb-4">
            {t.eraPage.eraNotFound}
          </h1>
          <Link href="/" className="text-gold hover:text-gold-light transition-colors">
            {t.eraPage.backToHome}
          </Link>
        </div>
      </div>
    );
  }

  const isEraObj = eraT && typeof eraT === "object" && "description" in eraT;
  const description = isEraObj ? eraT.description : era.description;
  const moments: string[] = isEraObj ? eraT.moments : era.keyMoments;

  return (
    <main className="min-h-screen bg-bg">
      {/* Hero section */}
      <section
        className="relative min-h-[60vh] flex items-center"
        style={{
          background: `linear-gradient(135deg, ${era.color}15 0%, transparent 50%)`,
        }}
      >
        {/* Accent glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-10"
          style={{ background: era.color }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          {/* Back link */}
          <Link href="/">
            <motion.div
              whileHover={{ x: dir === "rtl" ? 4 : -4 }}
              className="inline-flex items-center gap-2 text-sm text-gray hover:text-white transition-colors mb-8"
            >
              <ArrowIcon className="w-4 h-4" />
              {t.eraPage.backToJourney}
            </motion.div>
          </Link>

          {/* Era info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-1 rounded-full"
                style={{ background: era.color }}
              />
              <span className="text-sm text-gray tracking-wider uppercase">
                {era.startDate.split("-")[0]} –{" "}
                {era.endDate === "present" ? t.eras.present : era.endDate.split("-")[0]}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4">
              {isEraObj && eraT ? eraT.name : era.name}
            </h1>

            <p className="text-lg text-gray max-w-2xl mb-8">{description}</p>

            {/* Stats */}
            <div className="flex items-baseline gap-2">
              <AnimatedCounter
                to={era.goalsScored}
                duration={2}
                className="text-6xl md:text-8xl font-heading font-bold"
                style={{ color: era.color }}
              />
              <span className="text-2xl text-gray">{t.eraPage.goalsScored}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key moments */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <MotionText
            as="h2"
            className="text-3xl font-heading font-bold text-white mb-8"
          >
            {t.eraPage.keyMoments}
          </MotionText>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {moments.map((moment, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                      style={{ background: era.color }}
                    />
                    <p className="text-sm text-gray">{moment}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Goal list placeholder */}
      <section className="py-20 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <MotionText
            as="h2"
            className="text-3xl font-heading font-bold text-white mb-8"
          >
            {t.eraPage.allGoals}
          </MotionText>

          <GlassCard className="p-12 text-center">
            <p className="text-gray">
              {t.eraPage.placeholder(era.name, era.goalsScored)}
            </p>
            <p className="text-sm text-gray/50 mt-2">
              {t.eraPage.goalsToDisplay(era.goalsScored)}
            </p>
          </GlassCard>
        </div>
      </section>
    </main>
  );
}
