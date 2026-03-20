/**
 * Theme management module.
 * Handles dark/light mode toggle with localStorage persistence
 * and system preference detection.
 */

const STORAGE_KEY = 'sales-dashboard-theme';

/** Detect user's system preference */
function getSystemPreference() {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

/** Get the saved theme or fall back to system preference */
function getSavedTheme() {
  return localStorage.getItem(STORAGE_KEY) || getSystemPreference();
}

/** Apply theme to the DOM */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

/** Initialize theme system */
export function initTheme(onThemeChange) {
  const initialTheme = getSavedTheme();
  applyTheme(initialTheme);

  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
      if (onThemeChange) onThemeChange(next);
    });
  }

  // Listen for system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Only auto-switch if user hasn't set a manual preference
    if (!localStorage.getItem(STORAGE_KEY)) {
      const theme = e.matches ? 'dark' : 'light';
      applyTheme(theme);
      if (onThemeChange) onThemeChange(theme);
    }
  });

  return initialTheme;
}

/** Get current theme */
export function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') || 'light';
}
