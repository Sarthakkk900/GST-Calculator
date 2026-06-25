'use client';

/**
 * Header.jsx
 * Application header with title, subtitle, and dark mode toggle.
 */

import React from 'react';
import Button from './Button';

export default function Header({ darkMode, onToggleDarkMode }) {
  return (
    <header className="header no-print">
      <div className="header__content">
        <div className="header__text">
          <h1 className="header__title">
            <span className="header__title-icon">🧾</span>
            GST Invoice Calculator
          </h1>
          <p className="header__subtitle">
            Generate professional GST invoices instantly
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleDarkMode}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="header__theme-toggle"
          id="dark-mode-toggle"
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </Button>
      </div>
    </header>
  );
}
