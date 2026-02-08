"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  glassEffect?: boolean;
  hoverEffect?: boolean;
}

export function Card({
  children,
  className = "",
  onClick,
  glassEffect = true,
  hoverEffect = true,
}: CardProps) {
  const baseClasses = `
    rounded-2xl p-6 
    ${
      glassEffect
        ? "bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10"
        : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
    }
    shadow-xl shadow-black/5 dark:shadow-black/20
  `;

  const hoverClasses = hoverEffect
    ? "hover:bg-white/20 dark:hover:bg-white/10 hover:border-white/30 dark:hover:border-white/20 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
    : "";

  return (
    <motion.div
      className={`${baseClasses} ${hoverClasses} ${className}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hoverEffect ? { y: -2 } : {}}
    >
      {children}
    </motion.div>
  );
}
