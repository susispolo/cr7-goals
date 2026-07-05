"use client";

import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface Filters {
  club: string;
  competition: string;
  season: string;
  goalType: string;
}

interface GoalFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

const clubs = [
  "all",
  "Sporting CP",
  "Manchester United",
  "Real Madrid",
  "Juventus",
  "Al Nassr",
  "Portugal",
];

const competitions = [
  "all",
  "Premier League",
  "La Liga",
  "Champions League",
  "Serie A",
  "Saudi Pro League",
  "Copa del Rey",
  "FA Cup",
  "League Cup",
  "Nations League",
  "World Cup",
  "Euro",
  "Euro Qualifier",
  "WC Qualifier",
  "Supercopa de España",
  "UEFA Super Cup",
  "Club World Cup",
  "Arab Club Champions Cup",
  "Supercoppa Italiana",
  "Coppa Italia",
  "Friendly",
  "Primeira Liga",
];

const seasons = [
  "all",
  "2002-03",
  "2003-04",
  "2004-05",
  "2005-06",
  "2006-07",
  "2007-08",
  "2008-09",
  "2009-10",
  "2010-11",
  "2011-12",
  "2012-13",
  "2013-14",
  "2014-15",
  "2015-16",
  "2016-17",
  "2017-18",
  "2018-19",
  "2019-20",
  "2020-21",
  "2021-22",
  "2022-23",
  "2023-24",
  "2024-25",
  "2025-26",
];

const goalTypes = [
  "all",
  "right-foot",
  "left-foot",
  "header",
  "penalty",
  "free-kick",
];

export default function GoalFilters({ filters, onChange }: GoalFiltersProps) {
  const { t } = useLanguage();

  const handleChange = (key: keyof Filters, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap items-center gap-3 sm:gap-4 justify-center"
    >
      <div className="flex items-center gap-2 text-sm text-gray">
        <Filter className="w-4 h-4" />
        <span>{t.goalFilters.filter}</span>
      </div>

      {/* Club filter */}
      <select
        value={filters.club}
        onChange={(e) => handleChange("club", e.target.value)}
        className="px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold/50 appearance-none cursor-pointer"
      >
        {clubs.map((club) => (
          <option key={club} value={club} className="bg-bg-alt">
            {club === "all" ? t.goalFilters.allClubs : club}
          </option>
        ))}
      </select>

      {/* Competition filter */}
      <select
        value={filters.competition}
        onChange={(e) => handleChange("competition", e.target.value)}
        className="px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold/50 appearance-none cursor-pointer"
      >
        {competitions.map((comp) => (
          <option key={comp} value={comp} className="bg-bg-alt">
            {comp === "all" ? t.goalFilters.allCompetitions : comp}
          </option>
        ))}
      </select>

      {/* Season filter */}
      <select
        value={filters.season}
        onChange={(e) => handleChange("season", e.target.value)}
        className="px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold/50 appearance-none cursor-pointer"
      >
        {seasons.map((season) => (
          <option key={season} value={season} className="bg-bg-alt">
            {season === "all" ? t.goalFilters.allSeasons : season}
          </option>
        ))}
      </select>

      {/* Goal type filter */}
      <select
        value={filters.goalType}
        onChange={(e) => handleChange("goalType", e.target.value)}
        className="px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold/50 appearance-none cursor-pointer"
      >
        {goalTypes.map((type) => (
          <option key={type} value={type} className="bg-bg-alt">
            {type === "all" ? t.goalFilters.allTypes : type}
          </option>
        ))}
      </select>
    </motion.div>
  );
}
