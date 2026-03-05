import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
      ) : (
        <Sun className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
      )}
    </button>
  );
};

export default ThemeToggle;