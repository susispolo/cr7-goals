"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Era } from "@/lib/types";
import AnimatedCounter from "@/components/stats/AnimatedCounter";
import MotionText from "@/components/ui/MotionText";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import Image from "next/image";

interface EraSectionProps {
  era: Era;
  index: number;
}

export default function EraSection({ era, index }: EraSectionProps) {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const eraRaw: any = (t.eras as any)[era.slug];
  const isEraObj = eraRaw && typeof eraRaw === "object" && "description" in eraRaw;
  const eraT = isEraObj ? eraRaw as { name: string; description: string; moments: readonly string[] } : null;

  const photos = era.photos && era.photos.length > 0 ? era.photos : [era.image || "/images/celebration.jpg"];
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  useEffect(() => {
    if (photos.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [photos.length]);

  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center py-20"
      style={{
        background: `linear-gradient(135deg, ${era.color}08 0%, transparent 50%)`,
      }}
      aria-label={`${era.name} era section`}
    >
      {/* Accent glow */}
      <div
        className="absolute top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10"
        style={{ background: era.color, left: isEven ? "10%" : "auto", right: isEven ? "auto" : "10%" }}
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`${isEven ? "lg:order-1" : "lg:order-2"}`}
        >
          {/* Era label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-4"
          >
            <div
              className="w-8 h-1 rounded-full"
              style={{ background: era.color }}
            />
            <span className="text-xs tracking-[0.2em] uppercase text-gray">
              {era.startDate.split("-")[0]} – {era.endDate === "present" ? t.eras.present : era.endDate.split("-")[0]}
            </span>
          </motion.div>

          {/* Era name */}
          <MotionText
            as="h2"
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-4"
          >
            {isEraObj && eraT ? eraT.name : era.name}
          </MotionText>

          {/* Goal count */}
          <div className="flex items-baseline gap-2 mb-6">
            <AnimatedCounter
              to={era.goalsScored}
              duration={2}
              className="text-5xl md:text-7xl font-heading font-bold"
              style={{ color: era.color }}
              isInView={isInView}
            />
            <span className="text-xl text-gray">{t.eras.goals}</span>
          </div>

          {/* Description */}
          <p className="text-gray text-lg leading-relaxed mb-8 max-w-lg">
            {eraT && "description" in eraT ? eraT.description : era.description}
          </p>

          {/* Key moments */}
          <div className="space-y-3 mb-8">
            {(eraT && "moments" in eraT ? eraT.moments : era.keyMoments).slice(0, 3).map((moment, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3 text-sm text-gray"
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: era.color }}
                />
                {moment}
              </motion.div>
            ))}
          </div>

          {/* Explore link */}
          <Link href={`/era/${era.slug}`}>
            <motion.div
              whileHover={{ x: dir === "rtl" ? -4 : 4 }}
              className="inline-flex items-center gap-2 text-sm tracking-wider uppercase"
              style={{ color: era.color }}
            >
              {t.eras.explore} {era.name}
              <ArrowIcon className="w-4 h-4" />
            </motion.div>
          </Link>
        </motion.div>

        {/* Photo slideshow */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 50 : -50 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className={`${isEven ? "lg:order-2" : "lg:order-1"}`}
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
            {/* Glow behind image */}
            <div
              className="absolute -inset-4 rounded-3xl blur-2xl opacity-30"
              style={{ background: era.color }}
            />

            {/* Slideshow images */}
            {photos.map((photo, i) => (
              <Image
                key={photo}
                src={photo}
                alt={`${era.name} - Cristiano Ronaldo ${i + 1}`}
                fill
                className="object-cover transition-opacity duration-1000"
                style={{
                  objectPosition: "center center",
                  opacity: i === currentPhotoIndex ? 1 : 0,
                }}
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                quality={80}
              />
            ))}

            {/* Photo counter dots */}
            {photos.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {photos.map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === currentPhotoIndex
                        ? "bg-white w-6"
                        : "bg-white/40"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
