"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: ReactNode;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  className = "",
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const baseClasses = `
    inline-flex items-center justify-center gap-2 
    font-semibold rounded-xl 
    transition-all duration-200 
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent
  `;

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-violet-600 to-indigo-600 
      hover:from-violet-500 hover:to-indigo-500 
      text-white shadow-lg shadow-violet-500/25 
      hover:shadow-violet-500/40 hover:scale-105
      focus:ring-violet-500
    `,
    secondary: `
      bg-white/10 dark:bg-white/5 
      backdrop-blur-sm border border-white/20 dark:border-white/10
      text-gray-800 dark:text-white 
      hover:bg-white/20 dark:hover:bg-white/10 
      hover:border-white/30 hover:scale-105
      focus:ring-white/50
    `,
    danger: `
      bg-gradient-to-r from-red-600 to-rose-600 
      hover:from-red-500 hover:to-rose-500 
      text-white shadow-lg shadow-red-500/25 
      hover:shadow-red-500/40 hover:scale-105
      focus:ring-red-500
    `,
    ghost: `
      bg-transparent hover:bg-white/10 dark:hover:bg-white/5
      text-gray-600 dark:text-gray-300 
      hover:text-gray-800 dark:hover:text-white
      focus:ring-gray-500
    `,
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <motion.button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled || loading}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        icon
      )}
      {children}
    </motion.button>
  );
}
