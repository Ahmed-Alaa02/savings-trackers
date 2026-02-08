'use client';

import { useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Goal, GoalFormData, SavingsEntry } from '@/types';
import { useLocalStorage } from './useLocalStorage';

export function useGoals() {
  const [goals, setGoals] = useLocalStorage<Goal[]>('savings-goals', []);

  const createGoal = useCallback((formData: GoalFormData): Goal => {
    const newGoal: Goal = {
      id: uuidv4(),
      name: formData.name,
      targetAmount: formData.targetAmount,
      savedAmount: 0,
      currency: formData.currency,
      deadline: formData.deadline,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isCompleted: false,
      history: [],
    };

    setGoals(prev => [...prev, newGoal]);
    return newGoal;
  }, [setGoals]);

  const updateGoal = useCallback((id: string, updates: Partial<GoalFormData>) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === id) {
        return {
          ...goal,
          ...updates,
          updatedAt: new Date().toISOString(),
        };
      }
      return goal;
    }));
  }, [setGoals]);

  const deleteGoal = useCallback((id: string) => {
    setGoals(prev => prev.filter(goal => goal.id !== id));
  }, [setGoals]);

  const addSavings = useCallback((goalId: string, amount: number) => {
    const entry: SavingsEntry = {
      id: uuidv4(),
      amount,
      date: new Date().toISOString(),
      type: 'deposit',
    };

    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const newSavedAmount = goal.savedAmount + amount;
        const isCompleted = newSavedAmount >= goal.targetAmount;
        return {
          ...goal,
          savedAmount: Math.min(newSavedAmount, goal.targetAmount),
          isCompleted,
          updatedAt: new Date().toISOString(),
          history: [...goal.history, entry],
        };
      }
      return goal;
    }));
  }, [setGoals]);

  const withdrawSavings = useCallback((goalId: string, amount: number) => {
    const entry: SavingsEntry = {
      id: uuidv4(),
      amount,
      date: new Date().toISOString(),
      type: 'withdrawal',
    };

    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const newSavedAmount = Math.max(goal.savedAmount - amount, 0);
        return {
          ...goal,
          savedAmount: newSavedAmount,
          isCompleted: newSavedAmount >= goal.targetAmount,
          updatedAt: new Date().toISOString(),
          history: [...goal.history, entry],
        };
      }
      return goal;
    }));
  }, [setGoals]);

  const resetGoal = useCallback((goalId: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        return {
          ...goal,
          savedAmount: 0,
          isCompleted: false,
          updatedAt: new Date().toISOString(),
          history: [],
        };
      }
      return goal;
    }));
  }, [setGoals]);

  const getGoal = useCallback((id: string): Goal | undefined => {
    return goals.find(goal => goal.id === id);
  }, [goals]);

  return {
    goals,
    createGoal,
    updateGoal,
    deleteGoal,
    addSavings,
    withdrawSavings,
    resetGoal,
    getGoal,
  };
}
