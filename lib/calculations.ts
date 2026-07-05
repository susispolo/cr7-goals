import { Goal, CareerStats } from "./types";

export function calculateCareerStats(goals: Goal[]): CareerStats {
  const goalsByClub: Record<string, number> = {};
  const goalsByCompetition: Record<string, number> = {};
  const goalsByMinute: Record<number, number> = {};
  const goalsBySeason: Record<string, number> = {};
  const goalsByBodyPart: Record<string, number> = {};

  let penaltiesScored = 0;
  let freeKicksScored = 0;
  let headersScored = 0;

  goals.forEach((goal) => {
    // Goals by club
    goalsByClub[goal.club] = (goalsByClub[goal.club] || 0) + 1;

    // Goals by competition
    goalsByCompetition[goal.competition] =
      (goalsByCompetition[goal.competition] || 0) + 1;

    // Goals by minute bucket (every 15 minutes)
    const minuteBucket = Math.floor(goal.minute / 15) * 15;
    goalsByMinute[minuteBucket] = (goalsByMinute[minuteBucket] || 0) + 1;

    // Goals by season
    goalsBySeason[goal.season] = (goalsBySeason[goal.season] || 0) + 1;

    // Goals by body part
    goalsByBodyPart[goal.bodyPart] = (goalsByBodyPart[goal.bodyPart] || 0) + 1;

    // Special goal types
    if (goal.goalType === "penalty") penaltiesScored++;
    if (goal.goalType === "free-kick") freeKicksScored++;
    if (goal.bodyPart === "header") headersScored++;
  });

  // Calculate hat-tricks (simplified - 3+ goals in same match)
  const matchGroups: Record<string, Goal[]> = {};
  goals.forEach((goal) => {
    const key = `${goal.date}-${goal.club}`;
    if (!matchGroups[key]) matchGroups[key] = [];
    matchGroups[key].push(goal);
  });
  const hatTricks = Object.values(matchGroups).filter(
    (matchGoals) => matchGoals.length >= 3
  ).length;

  // Calculate braces (2 goals in same match)
  const braceCount = Object.values(matchGroups).filter(
    (matchGoals) => matchGoals.length === 2
  ).length;

  return {
    totalGoals: goals.length,
    totalAssists: 0, // Would need assist data
    totalMatches: 0, // Would need match data
    goalsPerMatch: 0,
    goalsByClub,
    goalsByCompetition,
    goalsByMinute,
    goalsBySeason,
    goalsByBodyPart,
    hatTricks,
    penaltiesScored,
    freeKicksScored,
    headersScored,
    braceCount,
    goalsInFinals: 0,
    uefaChampionGoals: goalsByCompetition["Champions League"] || 0,
  };
}

export function getGoalsByMinute(goals: Goal[]): Record<number, number> {
  const minuteCounts: Record<number, number> = {};
  goals.forEach((goal) => {
    minuteCounts[goal.minute] = (minuteCounts[goal.minute] || 0) + 1;
  });
  return minuteCounts;
}

export function getTopScorersByCompetition(
  goals: Goal[]
): { competition: string; count: number }[] {
  const counts: Record<string, number> = {};
  goals.forEach((goal) => {
    counts[goal.competition] = (counts[goal.competition] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([competition, count]) => ({ competition, count }))
    .sort((a, b) => b.count - a.count);
}

export function getGoalsPerSeason(goals: Goal[]): { season: string; count: number }[] {
  const counts: Record<string, number> = {};
  goals.forEach((goal) => {
    counts[goal.season] = (counts[goal.season] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([season, count]) => ({ season, count }))
    .sort((a, b) => a.season.localeCompare(b.season));
}
