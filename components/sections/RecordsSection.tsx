"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import MotionText from "@/components/ui/MotionText";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";

export default function RecordsSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="records"
      className="relative min-h-screen py-20 bg-gradient-to-b from-bg to-bg-alt"
      aria-label="Records and achievements"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Trophy hero image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden mb-16 aspect-[21/9]"
        >
          <Image
            src="/images/trophy.JPG"
            alt="Cristiano Ronaldo - Trophy"
            fill
            className="object-cover"
            style={{ objectPosition: "center center" }}
            sizes="100vw"
            loading="lazy"
            quality={80}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <p className="text-gold/60 text-sm tracking-wider uppercase mb-2 font-heading">{t.records.badge}</p>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
              {t.records.heading}
            </h2>
            <p className="text-gray text-lg max-w-2xl">
              {t.records.description}
            </p>
          </div>
        </motion.div>

        {/* Records grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.recordsList.map((record, i) => (
            <motion.div
              key={record.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            >
              <GlassCard className="p-6 h-full">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{record.icon}</span>
                  <div className="flex-1">
                    <p className="text-xs text-gold tracking-wider uppercase mb-1">
                      {record.title}
                    </p>
                    <p className="text-3xl font-heading font-bold text-white mb-2">
                      {record.value}
                    </p>
                    <p className="text-sm text-gray">{record.description}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Quote section with celebration photo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <div className="relative rounded-3xl overflow-hidden">
            {/* Background photo */}
            <div className="absolute inset-0">
              <Image
                src="/images/celebration.jpg"
                alt="Ronaldo celebration"
                fill
                className="object-cover"
                style={{ objectPosition: "center center" }}
                sizes="100vw"
                loading="lazy"
                quality={75}
              />
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            </div>

            {/* Quote content */}
            <div className="relative p-8 md:p-12 text-center">
              <div className="max-w-3xl mx-auto">
                <span className="text-6xl text-gold/30 font-serif">&ldquo;</span>
                <p className="text-xl md:text-2xl text-white/90 italic leading-relaxed -mt-8 mb-6">
                  {t.records.quote}
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-1 bg-gold rounded-full" />
                  <p className="text-gold text-sm tracking-wider uppercase font-heading">
                    {t.records.quoteAuthor}
                  </p>
                  <div className="w-12 h-1 bg-gold rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
