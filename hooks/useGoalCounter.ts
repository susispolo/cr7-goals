"use client";

import { useState, useEffect, useRef } from "react";
import { onGoalUpdate, getTotalGoals } from "@/lib/goalUpdater";

export interface GoalCounterOptions {
  initialCount?: number;
  animate?: boolean;
  duration?: number;
}

export function useGoalCounter(options: GoalCounterOptions = {}) {
  const { initialCount, animate = true, duration = 1000 } = options;
  const [count, setCount] = useState(initialCount ?? 0);
  const [displayCount, setDisplayCount] = useState(initialCount ?? 0);
  const [latestGoalNumber, setLatestGoalNumber] = useState<number | null>(null);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (initialCount === undefined) {
      setCount(getTotalGoals());
      setDisplayCount(getTotalGoals());
    }
  }, [initialCount]);

  useEffect(() => {
    const unsub = onGoalUpdate((event) => {
      if (event.type === "goal_added") {
        const newTotal = event.totalGoals;
        setCount(newTotal);
        setLatestGoalNumber(newTotal);

        if (animate) {
          if (animationRef.current) {
            clearTimeout(animationRef.current);
          }

          const startCount = displayCount;
          const diff = newTotal - startCount;
          const steps = 30;
          const stepDuration = duration / steps;
          let step = 0;

          const animateStep = () => {
            step++;
            const progress = step / steps;
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(startCount + diff * eased);
            setDisplayCount(current);

            if (step < steps) {
              animationRef.current = setTimeout(animateStep, stepDuration);
            }
          };

          animationRef.current = setTimeout(animateStep, stepDuration);
        } else {
          setDisplayCount(newTotal);
        }
      }
    });

    return () => {
      unsub();
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [animate, displayCount, duration]);

  return {
    count,
    displayCount,
    latestGoalNumber,
    isAnimating: displayCount !== count,
  };
}

export default useGoalCounter;
