"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Goal, CareerStats } from "@/lib/types";
import {
  onGoalUpdate,
  addGoal as addGoalToStore,
  loadGoals,
  getTotalGoals,
  getLatestGoal,
  getGoalsByClub,
  getGoalsByCompetition,
  getMilestones,
  getAllGoals,
  searchGoals,
  getQuickStats,
  GoalUpdateEvent,
} from "@/lib/goalUpdater";
import { calculateCareerStats } from "@/lib/calculations";
import { allGoals } from "@/data/goals";

export interface LiveGoalsState {
  goals: Goal[];
  totalGoals: number;
  latestGoal: Goal | null;
  stats: CareerStats;
  quickStats: ReturnType<typeof getQuickStats>;
  goalsByClub: Record<string, number>;
  goalsByCompetition: Record<string, number>;
  milestones: Goal[];
  isLoading: boolean;
  lastUpdate: GoalUpdateEvent | null;
}

export interface LiveGoalsActions {
  addGoal: (goalData: Omit<Goal, "id"> & { id?: number }) => Goal;
  searchGoals: (query: string) => Goal[];
  getGoalsByClub: () => Record<string, number>;
  getGoalsByCompetition: () => Record<string, number>;
  getMilestones: () => Goal[];
  getTotalGoals: () => number;
  getLatestGoal: () => Goal | null;
  exportGoals: () => string;
}

export function useLiveGoals(): LiveGoalsState & LiveGoalsActions {
  const [state, setState] = useState<LiveGoalsState>({
    goals: [],
    totalGoals: 0,
    latestGoal: null,
    stats: {
      totalGoals: 0,
      totalAssists: 0,
      totalMatches: 0,
      goalsPerMatch: 0,
      goalsByClub: {},
      goalsByCompetition: {},
      goalsByMinute: {},
      goalsBySeason: {},
      goalsByBodyPart: {},
      hatTricks: 0,
      penaltiesScored: 0,
      freeKicksScored: 0,
      headersScored: 0,
      braceCount: 0,
      goalsInFinals: 0,
      uefaChampionGoals: 0,
    },
    quickStats: {
      totalGoals: 0,
      totalClubs: 0,
      totalOpponents: 0,
      milestones: 0,
      penalties: 0,
      headers: 0,
      freeKicks: 0,
      leftFoot: 0,
      rightFoot: 0,
    },
    goalsByClub: {},
    goalsByCompetition: {},
    milestones: [],
    isLoading: true,
    lastUpdate: null,
  });

  const isInitialized = useRef(false);

  const updateState = useCallback(() => {
    const goals = getAllGoals();
    const stats = calculateCareerStats(goals);

    setState({
      goals,
      totalGoals: goals.length,
      latestGoal: getLatestGoal(),
      stats,
      quickStats: getQuickStats(),
      goalsByClub: getGoalsByClub(),
      goalsByCompetition: getGoalsByCompetition(),
      milestones: getMilestones(),
      isLoading: false,
      lastUpdate: null,
    });
  }, []);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    loadGoals(allGoals);
    updateState();
  }, [updateState]);

  useEffect(() => {
    const unsub = onGoalUpdate((event) => {
      setState((prev) => {
        const goals = getAllGoals();
        const stats = calculateCareerStats(goals);

        return {
          ...prev,
          goals,
          totalGoals: goals.length,
          latestGoal: getLatestGoal(),
          stats,
          quickStats: getQuickStats(),
          goalsByClub: getGoalsByClub(),
          goalsByCompetition: getGoalsByCompetition(),
          milestones: getMilestones(),
          isLoading: false,
          lastUpdate: event,
        };
      });
    });

    return unsub;
  }, []);

  const addGoal = useCallback(
    (goalData: Omit<Goal, "id"> & { id?: number }): Goal => {
      const newGoal = addGoalToStore(goalData);
      return newGoal;
    },
    []
  );

  const searchGoalsAction = useCallback((query: string): Goal[] => {
    return searchGoals(query);
  }, []);

  const getGoalsByClubAction = useCallback(() => {
    return getGoalsByClub();
  }, []);

  const getGoalsByCompetitionAction = useCallback(() => {
    return getGoalsByCompetition();
  }, []);

  const getMilestonesAction = useCallback(() => {
    return getMilestones();
  }, []);

  const getTotalGoalsAction = useCallback(() => {
    return getTotalGoals();
  }, []);

  const getLatestGoalAction = useCallback(() => {
    return getLatestGoal();
  }, []);

  const exportGoalsAction = useCallback(() => {
    const { exportGoals } = require("@/lib/goalUpdater");
    return exportGoals();
  }, []);

  return {
    ...state,
    addGoal,
    searchGoals: searchGoalsAction,
    getGoalsByClub: getGoalsByClubAction,
    getGoalsByCompetition: getGoalsByCompetitionAction,
    getMilestones: getMilestonesAction,
    getTotalGoals: getTotalGoalsAction,
    getLatestGoal: getLatestGoalAction,
    exportGoals: exportGoalsAction,
  };
}

export default useLiveGoals;
