"use client";

import { useRef, useState, useMemo } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import MotionText from "@/components/ui/MotionText";
import GoalCard from "@/components/goals/GoalCard";
import GoalFilters from "@/components/goals/GoalFilters";
import { allGoals } from "@/data/goals";
import { useLanguage } from "@/context/LanguageContext";

// Pagination tabs
const GOAL_TABS = [
  { label: "1 - 200", start: 1, end: 200 },
  { label: "201 - 400", start: 201, end: 400 },
  { label: "401 - 600", start: 401, end: 600 },
  { label: "601 - 800", start: 601, end: 800 },
  { label: "801 - 975", start: 801, end: 975 },
];

export default function TimelineSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [filters, setFilters] = useState({
    club: "all",
    competition: "all",
    season: "all",
    goalType: "all",
  });

  const { sortedGoals, goalNumberMap } = useMemo(() => {
    const sorted = [...allGoals].sort((a, b) => {
      const dateDiff = new Date(a.date).getTime() - new Date(b.date).getTime();
      if (dateDiff !== 0) return dateDiff;
      return a.id - b.id;
    });
    const map = new Map<number, number>();
    sorted.forEach((goal, i) => {
      map.set(goal.id, i + 1);
    });
    return { sortedGoals: sorted, goalNumberMap: map };
  }, []);

  const filteredGoals = useMemo(() => {
    return sortedGoals.filter((goal) => {
      if (filters.club !== "all" && goal.club !== filters.club) return false;
      if (filters.competition !== "all" && goal.competition !== filters.competition)
        return false;
      if (filters.season !== "all" && goal.season !== filters.season) return false;
      if (filters.goalType !== "all" && goal.goalType !== filters.goalType) return false;
      return true;
    });
  }, [sortedGoals, filters]);

  const currentTab = GOAL_TABS[activeTab];
  const tabGoals = useMemo(() => {
    return filteredGoals.filter((goal) => {
      const num = goalNumberMap.get(goal.id) ?? 0;
      return num >= currentTab.start && num <= currentTab.end;
    });
  }, [filteredGoals, goalNumberMap, currentTab]);

  const milestones = useMemo(() => {
    return tabGoals.filter((g) => g.isMilestone);
  }, [tabGoals]);

  const visibleGoals = useMemo(() => {
    if (expanded) return tabGoals;
    const first5 = tabGoals.slice(0, 5);
    const last5 = tabGoals.slice(-5);
    const seen = new Set<number>();
    const combined: typeof tabGoals = [];
    for (const g of [...first5, ...milestones, ...last5]) {
      if (!seen.has(g.id)) {
        seen.add(g.id);
        combined.push(g);
      }
    }
    return combined.sort((a, b) => {
      const aNum = goalNumberMap.get(a.id) ?? 0;
      const bNum = goalNumberMap.get(b.id) ?? 0;
      return aNum - bNum;
    });
  }, [tabGoals, milestones, expanded, goalNumberMap]);

  const hiddenCount = tabGoals.length - visibleGoals.length;
  const isFiltering = filters.club !== "all" || filters.competition !== "all" || filters.season !== "all" || filters.goalType !== "all";

  return (
    <section
      ref={ref}
      id="timeline"
      className="relative min-h-screen py-20 bg-gradient-to-b from-bg via-bg-alt to-bg"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-8">
          <MotionText
            as="h2"
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-4"
          >
            {t.timeline.heading}
          </MotionText>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            {t.timeline.description(allGoals.length)}
          </p>
        </div>

        {/* Filters */}
        <GoalFilters filters={filters} onChange={setFilters} />

        {/* Pagination tabs - scrollable on mobile */}
        {!isFiltering && (
          <div className="flex overflow-x-auto scroll-hidden justify-start sm:justify-center gap-2 mt-6 mb-8 px-2">
            {GOAL_TABS.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => { setActiveTab(i); setExpanded(false); }}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-heading rounded-lg transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                  activeTab === i
                    ? "bg-gold/20 text-gold border border-gold/30"
                    : "bg-white/5 text-gray hover:bg-white/10 border border-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Tab info */}
        <div className="text-center mb-6">
          <p className="text-sm text-gray">
            {isFiltering
              ? t.timeline.showingFiltered(filteredGoals.length)
              : t.timeline.goalRange(currentTab.start, Math.min(currentTab.end, filteredGoals.length), allGoals.length)}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-8">
          {/* Vertical line */}
          <div className="absolute start-6 md:start-1/2 top-0 bottom-0 w-px bg-white/10" />

          {/* Goal cards */}
          <div className="space-y-8">
            <AnimatePresence mode="sync">
              {visibleGoals.map((goal, i) => {
                const goalNumber = goalNumberMap.get(goal.id) ?? 0;
                return (
                  <motion.div
                    key={`${goal.id}-${goal.date}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: Math.min(i * 0.02, 0.5) }}
                    layout
                    className={`flex ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    } items-center gap-8`}
                  >
                    <div className="flex-1 ps-16 md:ps-0">
                      <GoalCard goal={goal} goalNumber={goalNumber} />
                    </div>
                    <div className="absolute start-6 md:start-1/2 -translate-x-1/2">
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          goal.isMilestone
                            ? "bg-gold border-gold glow-gold"
                            : "bg-bg-alt border-white/30"
                        }`}
                      />
                    </div>
                    <div className="hidden md:block flex-1" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Expand/Collapse */}
          {hiddenCount > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-12">
              <button
                onClick={() => setExpanded(true)}
                className="group inline-flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/30 rounded-2xl transition-all duration-300"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold/20 group-hover:bg-gold/30 transition-colors">
                  <ChevronDown className="w-5 h-5 text-gold" />
                </div>
                <div className="text-start">
                  <p className="text-sm font-heading font-semibold text-white">
                    {t.timeline.showAll(tabGoals.length)}
                  </p>
                  <p className="text-xs text-gray">{t.timeline.moreGoals(hiddenCount)}</p>
                </div>
              </button>
            </motion.div>
          )}

          {expanded && tabGoals.length > 20 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-12">
              <button
                onClick={() => setExpanded(false)}
                className="group inline-flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/30 rounded-2xl transition-all duration-300"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold/20 group-hover:bg-gold/30 transition-colors">
                  <ChevronUp className="w-5 h-5 text-gold" />
                </div>
                <div className="text-start">
                  <p className="text-sm font-heading font-semibold text-white">
                    {t.timeline.showKeyGoals}
                  </p>
                  <p className="text-xs text-gray">{t.timeline.collapseToMilestones}</p>
                </div>
              </button>
            </motion.div>
          )}

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-8"
          >
            <GlassCard className="inline-block px-8 py-4">
              <p className="text-sm text-gray">
                {expanded
                  ? t.timeline.showingAll(tabGoals.length)
                  : t.timeline.showingOf(visibleGoals.length, tabGoals.length)}
              </p>
              <p className="text-xs text-gray/50 mt-1">
                {t.timeline.sourceNote}
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
