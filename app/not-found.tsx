"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-bg overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/celebration.jpg"
          alt=""
          fill
          className="object-cover opacity-20"
          style={{ objectPosition: "center center" }}
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg to-bg/90" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/40 rounded-full"
            initial={{
              x: 100 + (i * 120) % 800,
              y: 200 + (i * 90) % 500,
              opacity: 0,
            }}
            animate={{
              y: [null, -300],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        {/* 404 number */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-[10rem] md:text-[14rem] font-heading font-bold leading-none"
          style={{
            background: "linear-gradient(135deg, #2dd4a8 0%, #5eead4 50%, #2dd4a8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter: "drop-shadow(0 0 40px rgba(45, 212, 168, 0.3))",
          }}
        >
          {t.notFound.heading}
        </motion.h1>

        {/* Divider line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4 mb-8"
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray text-xl md:text-2xl font-heading"
        >
          {t.notFound.description}
        </motion.p>

        {/* Humor line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-gray/50 text-sm mt-3 italic"
        >
          {t.notFound.humor}
        </motion.p>

        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-gold/10 text-gold border border-gold/30 rounded-full font-heading font-semibold hover:bg-gold/20 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(45,212,168,0.2)] transition-all duration-300 group"
          >
            <svg
              className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {t.notFound.backToHome}
          </Link>
        </motion.div>

        {/* Goal count Easter egg */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-gray/20 text-xs tracking-[0.3em] uppercase"
        >
          976 goals &bull; 0 pages found
        </motion.p>
      </div>
    </div>
  );
}
