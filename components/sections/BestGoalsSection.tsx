"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import MotionText from "@/components/ui/MotionText";
import ShareButton from "@/components/ui/ShareButton";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";

export default function BestGoalsSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative min-h-screen py-20 bg-gradient-to-b from-bg via-bg-alt to-bg"
      aria-label="Greatest goals and moments"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <MotionText
            as="h2"
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-4"
          >
            {t.bestGoals.heading}
          </MotionText>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            {t.bestGoals.description}
          </p>
        </div>

        {/* Goals grid - responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {t.bestGoalsList.map((goal, i) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.05 + i * 0.04 }}
            >
              <GlassCard className="overflow-hidden group h-full">
                {/* Photo */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={goal.image}
                    alt={goal.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    style={{ objectPosition: "center center" }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    quality={80}
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  {/* Goal number badge */}
                  <div className="absolute top-4 start-4 px-3 py-1 bg-gold/20 backdrop-blur-sm rounded-full border border-gold/30">
                    <span className="text-xs font-heading font-bold text-gold">
                      {t.bestGoals.goalNumber(goal.id)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-heading font-semibold text-white mb-2">
                    {goal.title}
                  </h3>
                  <p className="text-sm text-gray mb-4">{goal.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {goal.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-white/5 rounded-full text-gray"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ShareButton
                    title={goal.title}
                    text={goal.description}
                  />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
