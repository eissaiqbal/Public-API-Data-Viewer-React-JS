import React from 'react';
import './ThemeToggle.css';

function ThemeToggle({ theme, onToggle }) {
  return (
    <button 
      className={`theme-toggle ${theme}`}
      onClick={onToggle}
      aria-label="Toggle Dark Mode"
    >
      <div className="toggle-track">
        <div className="toggle-indicator">
          {theme === 'light' ? '🌙' : '☀️'}
        </div>
      </div>
      <span className="toggle-label">
        {theme === 'light' ? 'Dark' : 'Light'}
      </span>
    </button>
  );
}

export default ThemeToggle;