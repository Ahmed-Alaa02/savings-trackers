"use client";

import { motion } from "framer-motion";
import { IoWallet, IoFlag, IoTrendingUp } from "react-icons/io5";
import { Goal } from "@/types";
import { formatCurrency } from "@/utils/currency";
import { calculateProgress, calculateRemaining } from "@/utils/calculations";

interface ProgressDisplayProps {
  goal: Goal;
}

export function ProgressDisplay({ goal }: ProgressDisplayProps) {
  const progress = calculateProgress(goal.savedAmount, goal.targetAmount);
  const remaining = calculateRemaining(goal.savedAmount, goal.targetAmount);

  const stats = [
    {
      icon: IoWallet,
      label: "Saved",
      value: formatCurrency(goal.savedAmount, goal.currency),
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      icon: IoFlag,
      label: "Goal",
      value: formatCurrency(goal.targetAmount, goal.currency),
      color: "text-violet-500",
      bgColor: "bg-violet-500/10",
    },
    {
      icon: IoTrendingUp,
      label: "Remaining",
      value: formatCurrency(remaining, goal.currency),
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className="flex items-center gap-3 p-4 rounded-xl bg-white/5 dark:bg-white/5 border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {stat.label}
            </p>
            <p className="text-lg font-bold text-gray-800 dark:text-white">
              {stat.value}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
