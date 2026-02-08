"use client";

import { motion, AnimatePresence } from "framer-motion";
import { IoWallet } from "react-icons/io5";
import { Goal } from "@/types";
import { GoalCard } from "./GoalCard";

interface GoalListProps {
  goals: Goal[];
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
  onAddSavings: (goal: Goal) => void;
  onReset: (id: string) => void;
}

export function GoalList({
  goals,
  onEdit,
  onDelete,
  onAddSavings,
  onReset,
}: GoalListProps) {
  if (goals.length === 0) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center py-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="p-6 rounded-full bg-violet-500/10 mb-6">
          <IoWallet className="w-16 h-16 text-violet-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
          No savings goals yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-md">
          Create your first savings goal to start tracking your progress toward
          financial freedom!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {goals.map((goal, index) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ delay: index * 0.1 }}
            layout
          >
            <GoalCard
              goal={goal}
              onEdit={onEdit}
              onDelete={onDelete}
              onAddSavings={onAddSavings}
              onReset={onReset}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
