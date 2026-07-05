import { Goal } from "./types";

/**
 * Live Goal Updater for CR7 Tracker
 *
 * Usage: When Ronaldo scores a new goal, call addGoal() with the goal data.
 * This updates all goals data, records, and statistics automatically.
 *
 * Example:
 *   import { addGoal, getTotalGoals } from "@/lib/goalUpdater";
 *
 *   addGoal({
 *     date: "2026-07-05",
 *     minute: 23,
 *     opponent: "Brazil",
 *     competition: "World Cup",
 *     season: "2026",
 *     club: "Portugal",
 *     homeAway: "home",
 *     matchResult: "2-1",
 *     goalType: "right-foot",
 *     bodyPart: "foot",
 *     description: "Quarter-final winner",
 *   });
 */

// In-memory goal store (persists during session)
let goalStore: Goal[] = [];

// Listeners for real-time updates
type UpdateListener = (data: GoalUpdateEvent) => void;
const listeners: UpdateListener[] = [];

export interface GoalUpdateEvent {
  type: "goal_added" | "goals_loaded";
  totalGoals: number;
  latestGoal?: Goal;
  timestamp: number;
}

/**
 * Subscribe to goal updates
 * Returns unsubscribe function
 */
export function onGoalUpdate(callback: UpdateListener): () => void {
  listeners.push(callback);
  return () => {
    const idx = listeners.indexOf(callback);
    if (idx > -1) listeners.splice(idx, 1);
  };
}

function emit(event: GoalUpdateEvent) {
  listeners.forEach((cb) => cb(event));
}

/**
 * Add a new goal when Ronaldo scores
 * Automatically updates total count, assigns sequential number, and notifies listeners
 */
export function addGoal(
  goalData: Omit<Goal, "id"> & { id?: number }
): Goal {
  const totalGoals = goalStore.length;
  const newId = goalData.id ?? totalGoals + 1;

  const newGoal: Goal = {
    ...goalData,
    id: newId,
  };

  goalStore.push(newGoal);

  const event: GoalUpdateEvent = {
    type: "goal_added",
    totalGoals: goalStore.length,
    latestGoal: newGoal,
    timestamp: Date.now(),
  };

  emit(event);
  console.log(
    `⚽ GOAL! #${goalStore.length} — vs ${newGoal.opponent} (${newGoal.date})`
  );

  return newGoal;
}

/**
 * Get total goals scored
 */
export function getTotalGoals(): number {
  return goalStore.length;
}

/**
 * Get latest goal
 */
export function getLatestGoal(): Goal | null {
  return goalStore.length > 0 ? goalStore[goalStore.length - 1] : null;
}

/**
 * Get goals by club
 */
export function getGoalsByClub(): Record<string, number> {
  const counts: Record<string, number> = {};
  goalStore.forEach((g) => {
    counts[g.club] = (counts[g.club] || 0) + 1;
  });
  return counts;
}

/**
 * Get goals by competition
 */
export function getGoalsByCompetition(): Record<string, number> {
  const counts: Record<string, number> = {};
  goalStore.forEach((g) => {
    counts[g.competition] = (counts[g.competition] || 0) + 1;
  });
  return counts;
}

/**
 * Get milestone goals (every 100th, plus special milestones)
 */
export function getMilestones(): Goal[] {
  return goalStore.filter((g) => g.isMilestone);
}

/**
 * Load initial goals from the data files
 * Call this on app startup
 */
export function loadGoals(goals: Goal[]): void {
  goalStore = [...goals];
  emit({
    type: "goals_loaded",
    totalGoals: goalStore.length,
    timestamp: Date.now(),
  });
}

/**
 * Update a goal's data (e.g., add video URL, fix description)
 */
export function updateGoal(
  goalId: number,
  updates: Partial<Goal>
): Goal | null {
  const idx = goalStore.findIndex((g) => g.id === goalId);
  if (idx === -1) return null;

  goalStore[idx] = { ...goalStore[idx], ...updates };
  return goalStore[idx];
}

/**
 * Get all goals
 */
export function getAllGoals(): Goal[] {
  return [...goalStore];
}

/**
 * Search goals by opponent or description
 */
export function searchGoals(query: string): Goal[] {
  const lower = query.toLowerCase();
  return goalStore.filter(
    (g) =>
      g.opponent.toLowerCase().includes(lower) ||
      (g.description && g.description.toLowerCase().includes(lower)) ||
      g.competition.toLowerCase().includes(lower)
  );
}

/**
 * Export goals as JSON (for backup/sharing)
 */
export function exportGoals(): string {
  return JSON.stringify(goalStore, null, 2);
}

/**
 * Quick stats summary
 */
export function getQuickStats() {
  return {
    totalGoals: goalStore.length,
    totalClubs: [...new Set(goalStore.map((g) => g.club))].length,
    totalOpponents: [...new Set(goalStore.map((g) => g.opponent))].length,
    milestones: goalStore.filter((g) => g.isMilestone).length,
    penalties: goalStore.filter((g) => g.goalType === "penalty").length,
    headers: goalStore.filter((g) => g.goalType === "header").length,
    freeKicks: goalStore.filter((g) => g.goalType === "free-kick").length,
    leftFoot: goalStore.filter((g) => g.goalType === "left-foot").length,
    rightFoot: goalStore.filter((g) => g.goalType === "right-foot").length,
  };
}
