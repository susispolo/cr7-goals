"use client";

import { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ScrollToTop from "@/components/ui/ScrollToTop";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/layout/ScrollProgress";
import HeroSection from "@/components/hero/HeroSection";
import EraSection from "@/components/sections/EraSection";
import Footer from "@/components/layout/Footer";
import PersianPopup from "@/components/ui/PersianPopup";
import ContactSection from "@/components/sections/ContactSection";
import { eras } from "@/data/eras";

const StatsSection = dynamic(() => import("@/components/sections/StatsSection"), {
  loading: () => <div className="min-h-screen bg-bg" />,
  ssr: false,
});

const TrophiesSection = dynamic(() => import("@/components/sections/TrophiesSection"), {
  loading: () => <div className="min-h-screen bg-bg" />,
  ssr: false,
});

const BestGoalsSection = dynamic(() => import("@/components/sections/BestGoalsSection"), {
  loading: () => <div className="min-h-screen bg-bg" />,
  ssr: false,
});

const RecordsSection = dynamic(() => import("@/components/sections/RecordsSection"), {
  loading: () => <div className="min-h-screen bg-bg" />,
  ssr: false,
});

const MouseFollower = dynamic(() => import("@/components/ui/MouseFollower"), {
  ssr: false,
});

const ChatPopup = dynamic(() => import("@/components/chat/ChatPopup"), {
  ssr: false,
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative">
      {/* Loading screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Mouse follower effect */}
      <MouseFollower />

      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Hero section */}
      <HeroSection />

      {/* Journey / Era sections */}
      <div id="journey">
        {eras.map((era, index) => (
          <EraSection key={era.slug} era={era} index={index} />
        ))}
      </div>

      {/* Statistics section - lazy loaded */}
      <Suspense fallback={<div className="min-h-screen bg-bg" />}>
        <StatsSection />
      </Suspense>

      {/* Trophies section - lazy loaded */}
      <Suspense fallback={<div className="min-h-screen bg-bg" />}>
        <TrophiesSection />
      </Suspense>

      {/* Best Goals section - lazy loaded */}
      <Suspense fallback={<div className="min-h-screen bg-bg" />}>
        <BestGoalsSection />
      </Suspense>

      {/* Records section - lazy loaded */}
      <Suspense fallback={<div className="min-h-screen bg-bg" />}>
        <RecordsSection />
      </Suspense>

      {/* Contact section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Scroll to top button */}
      <ScrollToTop />

      {/* Persian language popup */}
      <PersianPopup />

      {/* Live chat popup */}
      <ChatPopup />
    </main>
  );
}
