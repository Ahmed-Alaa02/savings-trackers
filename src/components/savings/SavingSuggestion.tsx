"use client";

import { motion } from "framer-motion";
import { IoCalendar, IoToday, IoCalendarClear } from "react-icons/io5";
import { Goal } from "@/types";
import { formatCurrency } from "@/utils/currency";
import {
  calculateDailySavingNeeded,
  calculateWeeklySavingNeeded,
  calculateMonthlySavingNeeded,
  calculateDaysRemaining,
} from "@/utils/calculations";

interface SavingSuggestionProps {
  goal: Goal;
}

export function SavingSuggestion({ goal }: SavingSuggestionProps) {
  const daily = calculateDailySavingNeeded(goal);
  const weekly = calculateWeeklySavingNeeded(goal);
  const monthly = calculateMonthlySavingNeeded(goal);
  const daysRemaining = calculateDaysRemaining(goal.deadline);

  if (!goal.deadline || goal.isCompleted) {
    return null;
  }

  if (daysRemaining !== null && daysRemaining <= 0) {
    return (
      <motion.div
        className="p-4 rounded-xl bg-red-500/10 border border-red-500/20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-sm font-medium text-red-500">
          ⚠️ This goal is past its deadline. Consider updating the deadline or
          adjusting your goal.
        </p>
      </motion.div>
    );
  }

  const suggestions = [
    {
      icon: IoToday,
      label: "Daily",
      value: daily,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      icon: IoCalendar,
      label: "Weekly",
      value: weekly,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: IoCalendarClear,
      label: "Monthly",
      value: monthly,
      color: "text-violet-500",
      bgColor: "bg-violet-500/10",
    },
  ];

  return (
    <motion.div
      className="space-y-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">
        💡 To reach your goal on time, save:
      </h4>

      <div className="grid grid-cols-3 gap-3">
        {suggestions.map((suggestion, index) => (
          <motion.div
            key={suggestion.label}
            className={`p-3 rounded-xl ${suggestion.bgColor} text-center`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <suggestion.icon
              className={`w-5 h-5 mx-auto ${suggestion.color}`}
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {suggestion.label}
            </p>
            <p className={`font-bold ${suggestion.color}`}>
              {suggestion.value
                ? formatCurrency(suggestion.value, goal.currency)
                : "-"}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
