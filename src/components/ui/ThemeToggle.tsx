"use client";

import { motion } from "framer-motion";
import { IoSunny, IoMoon } from "react-icons/io5";
import { useTheme } from "@/context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="
        relative p-3 rounded-xl
        bg-white/10 dark:bg-white/5 
        backdrop-blur-sm 
        border border-white/20 dark:border-white/10
        hover:bg-white/20 dark:hover:bg-white/10
        transition-colors duration-200
      "
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {theme === "dark" ? (
          <IoMoon className="w-5 h-5 text-violet-400" />
        ) : (
          <IoSunny className="w-5 h-5 text-amber-500" />
        )}
      </motion.div>
    </motion.button>
  );
}
