"use client";

import React, { createContext, useContext } from "react";
import { Goal, GoalFormData } from "@/types";
import { useGoals } from "@/hooks/useGoals";

interface GoalsContextType {
  goals: Goal[];
  createGoal: (formData: GoalFormData) => Goal;
  updateGoal: (id: string, updates: Partial<GoalFormData>) => void;
  deleteGoal: (id: string) => void;
  addSavings: (goalId: string, amount: number) => void;
  withdrawSavings: (goalId: string, amount: number) => void;
  resetGoal: (goalId: string) => void;
  getGoal: (id: string) => Goal | undefined;
}

const GoalsContext = createContext<GoalsContextType | undefined>(undefined);

export function GoalsProvider({ children }: { children: React.ReactNode }) {
  const goalsHook = useGoals();

  return (
    <GoalsContext.Provider value={goalsHook}>{children}</GoalsContext.Provider>
  );
}

export function useGoalsContext() {
  const context = useContext(GoalsContext);
  if (context === undefined) {
    throw new Error("useGoalsContext must be used within a GoalsProvider");
  }
  return context;
}
