"use client";

import { motion } from "framer-motion";
import { Goal } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import { Play, Calendar, Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface GoalCardProps {
  goal: Goal;
  goalNumber?: number;
  onClick?: () => void;
}

export default function GoalCard({ goal, goalNumber, onClick }: GoalCardProps) {
  const { t, lang } = useLanguage();
  const displayNumber = goalNumber ?? goal.id;

  return (
    <GlassCard
      className="p-4 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        {/* Goal number */}
        <div className="flex-shrink-0">
          <div
            className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-heading font-bold text-sm sm:text-lg ${
              goal.isMilestone
                ? "bg-gold/20 text-gold border border-gold/30"
                : "bg-white/5 text-white"
            }`}
          >
            #{displayNumber}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-sm font-heading font-semibold text-white truncate">
              {t.goalCard.vs} {goal.opponent}
            </span>
            {goal.isMilestone && (
              <span className="px-2 py-0.5 text-[10px] bg-gold/20 text-gold rounded-full border border-gold/30">
                {goal.milestoneType}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-gray mb-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(goal.date).toLocaleDateString(lang === "fa" ? "fa-IR" : "en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {goal.minute}&apos;
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {goal.homeAway === "home" ? t.goalCard.home : t.goalCard.away}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-0.5 text-[10px] bg-white/5 rounded text-gray">
              {goal.competition}
            </span>
            <span className="px-2 py-0.5 text-[10px] bg-white/5 rounded text-gray">
              {goal.goalType}
            </span>
            <span className="px-2 py-0.5 text-[10px] bg-white/5 rounded text-gray">
              {goal.season}
            </span>
          </div>

          {goal.description && (
            <p className="text-xs text-gray mt-2 truncate">{goal.description}</p>
          )}
        </div>

        {/* Play button on hover */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="flex-shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Play className="w-4 h-4 text-gold ms-0.5" />
        </motion.div>
      </div>
    </GlassCard>
  );
}
