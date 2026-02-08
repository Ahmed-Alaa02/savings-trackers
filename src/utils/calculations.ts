// Savings calculations utility

import { Goal } from '@/types';

export function calculateProgress(saved: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min((saved / target) * 100, 100);
}

export function calculateRemaining(saved: number, target: number): number {
  return Math.max(target - saved, 0);
}

export function calculateDaysRemaining(deadline: string | null): number | null {
  if (!deadline) return null;
  const today = new Date();
  const deadlineDate = new Date(deadline);
  const diffTime = deadlineDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function calculateDailySavingNeeded(goal: Goal): number | null {
  const daysRemaining = calculateDaysRemaining(goal.deadline);
  if (daysRemaining === null || daysRemaining <= 0) return null;
  
  const remaining = calculateRemaining(goal.savedAmount, goal.targetAmount);
  return remaining / daysRemaining;
}

export function calculateWeeklySavingNeeded(goal: Goal): number | null {
  const daily = calculateDailySavingNeeded(goal);
  if (daily === null) return null;
  return daily * 7;
}

export function calculateMonthlySavingNeeded(goal: Goal): number | null {
  const daily = calculateDailySavingNeeded(goal);
  if (daily === null) return null;
  return daily * 30;
}

export function getProgressColor(progress: number): string {
  if (progress >= 100) return '#10b981'; // green
  if (progress >= 75) return '#22c55e';  // light green
  if (progress >= 50) return '#eab308';  // yellow
  if (progress >= 25) return '#f97316';  // orange
  return '#ef4444'; // red
}

export function getProgressGradient(progress: number): string {
  if (progress >= 100) return 'from-emerald-500 to-green-500';
  if (progress >= 75) return 'from-green-400 to-emerald-500';
  if (progress >= 50) return 'from-yellow-400 to-green-400';
  if (progress >= 25) return 'from-orange-400 to-yellow-400';
  return 'from-red-400 to-orange-400';
}
