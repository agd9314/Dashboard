import React from "react";
import { motion } from "framer-motion";
import { FiMoon, FiSun } from "react-icons/fi";
import { useDashboard } from "../context/DashboardContext";

const TOGGLE_CLASSES =
  "text-xs font-medium flex items-center gap-2 px-3 py-1.5 transition-colors relative z-10";

const ThemeToggle = () => {
  const { theme, setTheme } = useDashboard();
  
  const handleToggle = (newTheme, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    setTheme(newTheme, { x: `${x}px`, y: `${y}px` });
  };
  
  return (
    <div className="relative flex w-fit items-center rounded-full bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-300">
      <button
        className={`${TOGGLE_CLASSES} ${
          theme === "light" ? "text-white" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
        }`}
        onClick={(e) => handleToggle("light", e)}
      >
        <FiSun className="relative z-10 text-sm" />
        <span className="relative z-10">Light</span>
      </button>
      <button
        className={`${TOGGLE_CLASSES} ${
          theme === "dark" ? "text-white" : "text-slate-400 hover:text-slate-200"
        }`}
        onClick={(e) => handleToggle("dark", e)}
      >
        <FiMoon className="relative z-10 text-sm" />
        <span className="relative z-10">Dark</span>
      </button>
      <div
        className={`absolute inset-0 z-0 flex p-1 ${
          theme === "dark" ? "justify-end" : "justify-start"
        }`}
      >
        <motion.span
          layout
          transition={{ type: "spring", damping: 15, stiffness: 250 }}
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 shadow-md"
        />
      </div>
    </div>
  );
};

export default ThemeToggle;
