// API-ready service layer for goals
// This can be easily switched from localStorage to REST API

import { Goal, GoalFormData, SavingsEntry } from '@/types';

const STORAGE_KEY = 'savings-goals';

// Simulated API delay for future backend integration
const simulateDelay = (ms: number = 100) => new Promise((resolve) => setTimeout(resolve, ms));

export const goalService = {
  // Get all goals
  async getGoals(): Promise<Goal[]> {
    await simulateDelay();
    
    // For future API integration, replace with:
    // const response = await fetch('/api/goals');
    // return response.json();
    
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  // Get single goal
  async getGoal(id: string): Promise<Goal | null> {
    await simulateDelay();
    
    // For future API integration, replace with:
    // const response = await fetch(`/api/goals/${id}`);
    // return response.json();
    
    const goals = await this.getGoals();
    return goals.find((g) => g.id === id) || null;
  },

  // Create goal
  async createGoal(data: GoalFormData): Promise<Goal> {
    await simulateDelay();
    
    // For future API integration, replace with:
    // const response = await fetch('/api/goals', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data),
    // });
    // return response.json();
    
    const newGoal: Goal = {
      id: crypto.randomUUID(),
      name: data.name,
      targetAmount: data.targetAmount,
      savedAmount: 0,
      currency: data.currency,
      deadline: data.deadline,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isCompleted: false,
      history: [],
    };

    const goals = await this.getGoals();
    goals.push(newGoal);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
    
    return newGoal;
  },

  // Update goal
  async updateGoal(id: string, updates: Partial<GoalFormData>): Promise<Goal | null> {
    await simulateDelay();
    
    // For future API integration, replace with:
    // const response = await fetch(`/api/goals/${id}`, {
    //   method: 'PATCH',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(updates),
    // });
    // return response.json();
    
    const goals = await this.getGoals();
    const index = goals.findIndex((g) => g.id === id);
    
    if (index === -1) return null;
    
    goals[index] = {
      ...goals[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
    return goals[index];
  },

  // Delete goal
  async deleteGoal(id: string): Promise<boolean> {
    await simulateDelay();
    
    // For future API integration, replace with:
    // await fetch(`/api/goals/${id}`, { method: 'DELETE' });
    
    const goals = await this.getGoals();
    const filtered = goals.filter((g) => g.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    
    return true;
  },

  // Add savings entry
  async addSavingsEntry(goalId: string, amount: number, type: 'deposit' | 'withdrawal'): Promise<SavingsEntry | null> {
    await simulateDelay();
    
    // For future API integration, replace with:
    // const response = await fetch(`/api/goals/${goalId}/savings`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ amount, type }),
    // });
    // return response.json();
    
    const goals = await this.getGoals();
    const goal = goals.find((g) => g.id === goalId);
    
    if (!goal) return null;
    
    const entry: SavingsEntry = {
      id: crypto.randomUUID(),
      amount,
      date: new Date().toISOString(),
      type,
    };
    
    goal.history.push(entry);
    goal.savedAmount = type === 'deposit' 
      ? Math.min(goal.savedAmount + amount, goal.targetAmount)
      : Math.max(goal.savedAmount - amount, 0);
    goal.isCompleted = goal.savedAmount >= goal.targetAmount;
    goal.updatedAt = new Date().toISOString();
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
    
    return entry;
  },

  // Get savings history
  async getSavingsHistory(goalId: string): Promise<SavingsEntry[]> {
    await simulateDelay();
    
    // For future API integration, replace with:
    // const response = await fetch(`/api/goals/${goalId}/savings`);
    // return response.json();
    
    const goal = await this.getGoal(goalId);
    return goal?.history || [];
  },
};
