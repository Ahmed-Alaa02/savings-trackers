// Core Types for Savings Goal Tracker

export interface SavingsEntry {
  id: string;
  amount: number;
  date: string;
  type: 'deposit' | 'withdrawal';
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  currency: string;
  deadline: string | null;
  createdAt: string;
  updatedAt: string;
  isCompleted: boolean;
  history: SavingsEntry[];
}

export interface GoalFormData {
  name: string;
  targetAmount: number;
  currency: string;
  deadline: string | null;
}

export type Theme = 'light' | 'dark';
