export interface Goal {
  id: number;
  date: string;
  minute: number;
  addedTime?: number;
  opponent: string;
  competition: string;
  season: string;
  club: string;
  homeAway: "home" | "away" | "neutral";
  matchResult: string;
  goalType:
    | "left-foot"
    | "right-foot"
    | "header"
    | "penalty"
    | "free-kick"
    | "extra-time"
    | "own-goal"
    | "volley"
    | "bicycle"
    | "other";
  bodyPart: "foot" | "header" | "other";
  assistBy?: string;
  videoUrl?: string;
  description?: string;
  shotLocation?: { x: number; y: number };
  isMilestone?: boolean;
  milestoneType?: string;
  tags?: string[];
}

export interface Era {
  slug: string;
  name: string;
  club: string;
  startDate: string;
  endDate: string;
  color: string;
  accentColor: string;
  goalsScored: number;
  description: string;
  keyMoments: string[];
  image?: string;
  photos?: string[];
}

export interface Trophy {
  name: string;
  image: string;
  count?: number;
  club?: string;
  year?: string;
  years?: string;
  individual?: boolean;
}

export interface CareerStats {
  totalGoals: number;
  totalAssists: number;
  totalMatches: number;
  goalsPerMatch: number;
  goalsByClub: Record<string, number>;
  goalsByCompetition: Record<string, number>;
  goalsByMinute: Record<number, number>;
  goalsBySeason: Record<string, number>;
  goalsByBodyPart: Record<string, number>;
  hatTricks: number;
  penaltiesScored: number;
  freeKicksScored: number;
  headersScored: number;
  braceCount: number;
  goalsInFinals: number;
  uefaChampionGoals: number;
}

export interface RecordItem {
  title: string;
  value: string | number;
  description: string;
  icon?: string;
}
