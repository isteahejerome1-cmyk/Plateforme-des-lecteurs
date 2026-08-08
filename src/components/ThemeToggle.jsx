import React from 'react';
import { useTheme } from '../contexts/ThemeContext.jsx';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      aria-label={`Activer le mode ${theme === 'dark' ? 'clair' : 'sombre'}`}
      onClick={toggleTheme}
      title={`Basculer en mode ${theme === 'dark' ? 'clair' : 'sombre'}`}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;
