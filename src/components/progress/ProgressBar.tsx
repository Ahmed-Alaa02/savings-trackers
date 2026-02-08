"use client";

import { motion } from "framer-motion";
import { getProgressGradient } from "@/utils/calculations";

interface ProgressBarProps {
  progress: number;
  showMilestones?: boolean;
  height?: number;
}

export function ProgressBar({
  progress,
  showMilestones = true,
  height = 12,
}: ProgressBarProps) {
  const gradientClass = getProgressGradient(progress);
  const milestones = [25, 50, 75, 100];

  return (
    <div className="w-full">
      <div
        className="relative w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
        style={{ height }}
      >
        {/* Progress fill */}
        <motion.div
          className={`h-full bg-gradient-to-r ${gradientClass} rounded-full relative`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </motion.div>

        {/* Milestones */}
        {showMilestones &&
          milestones.map((milestone) => (
            <div
              key={milestone}
              className={`absolute top-0 bottom-0 w-0.5 ${
                progress >= milestone
                  ? "bg-white/50"
                  : "bg-gray-400 dark:bg-gray-600"
              }`}
              style={{ left: `${milestone}%` }}
            />
          ))}
      </div>

      {/* Milestone labels */}
      {showMilestones && (
        <div className="flex justify-between mt-1 px-1">
          <span className="text-xs text-gray-500 dark:text-gray-400">0%</span>
          {milestones.slice(0, -1).map((milestone) => (
            <span
              key={milestone}
              className={`text-xs ${
                progress >= milestone
                  ? "text-violet-600 dark:text-violet-400 font-medium"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {milestone}%
            </span>
          ))}
          <span className="text-xs text-gray-500 dark:text-gray-400">100%</span>
        </div>
      )}
    </div>
  );
}
