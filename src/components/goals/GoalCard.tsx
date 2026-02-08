"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  IoTrash,
  IoCreate,
  IoAdd,
  IoCheckmarkCircle,
  IoTime,
  IoRefresh,
} from "react-icons/io5";
import { Goal } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ProgressCircle } from "@/components/progress/ProgressCircle";
import { ProgressBar } from "@/components/progress/ProgressBar";
import { fireCelebration } from "@/components/effects/Confetti";
import { formatCurrency } from "@/utils/currency";
import {
  calculateProgress,
  calculateRemaining,
  calculateDaysRemaining,
} from "@/utils/calculations";

interface GoalCardProps {
  goal: Goal;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
  onAddSavings: (goal: Goal) => void;
  onReset: (id: string) => void;
}

export function GoalCard({
  goal,
  onEdit,
  onDelete,
  onAddSavings,
  onReset,
}: GoalCardProps) {
  const [hasShownCelebration, setHasShownCelebration] = useState(false);
  const progress = calculateProgress(goal.savedAmount, goal.targetAmount);
  const remaining = calculateRemaining(goal.savedAmount, goal.targetAmount);
  const daysRemaining = calculateDaysRemaining(goal.deadline);

  // Trigger celebration when goal is completed
  useEffect(() => {
    if (goal.isCompleted && !hasShownCelebration) {
      fireCelebration();
      setHasShownCelebration(true);
    }
  }, [goal.isCompleted, hasShownCelebration]);

  return (
    <Card className="relative overflow-hidden">
      {/* Completed badge */}
      {goal.isCompleted && (
        <motion.div
          className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-500"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <IoCheckmarkCircle className="w-4 h-4" />
          <span className="text-xs font-medium">Completed!</span>
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Progress Circle */}
        <div className="flex justify-center sm:justify-start">
          <ProgressCircle progress={progress} size={100} />
        </div>

        {/* Goal Info */}
        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              {goal.name}
            </h3>
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
              <span>
                Saved:{" "}
                <span className="font-semibold text-emerald-500">
                  {formatCurrency(goal.savedAmount, goal.currency)}
                </span>
              </span>
              <span>
                Goal:{" "}
                <span className="font-semibold text-violet-500">
                  {formatCurrency(goal.targetAmount, goal.currency)}
                </span>
              </span>
              <span>
                Remaining:{" "}
                <span className="font-semibold text-amber-500">
                  {formatCurrency(remaining, goal.currency)}
                </span>
              </span>
            </div>
          </div>

          {/* Deadline */}
          {goal.deadline && (
            <div className="flex items-center gap-2 text-sm">
              <IoTime className="w-4 h-4 text-gray-400" />
              <span className="text-gray-500 dark:text-gray-400">
                {daysRemaining !== null && daysRemaining > 0 ? (
                  <>
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {daysRemaining} days
                    </span>{" "}
                    remaining
                  </>
                ) : daysRemaining === 0 ? (
                  <span className="text-amber-500 font-medium">Due today!</span>
                ) : (
                  <span className="text-red-500 font-medium">Overdue</span>
                )}
              </span>
            </div>
          )}

          {/* Progress Bar */}
          <ProgressBar progress={progress} showMilestones={false} height={8} />

          {/* Actions */}
          <div className="flex flex-wrap gap-2 pt-2">
            {!goal.isCompleted && (
              <Button
                size="sm"
                onClick={() => onAddSavings(goal)}
                icon={<IoAdd className="w-4 h-4" />}
              >
                Add Savings
              </Button>
            )}
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onEdit(goal)}
              icon={<IoCreate className="w-4 h-4" />}
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onReset(goal.id)}
              icon={<IoRefresh className="w-4 h-4" />}
            >
              Reset
            </Button>
            <Button
              size="sm"
              variant="danger"
              onClick={() => onDelete(goal.id)}
              icon={<IoTrash className="w-4 h-4" />}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
