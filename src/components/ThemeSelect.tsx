'use client';

import { useEffect, useRef } from 'react';

type Theme = 'system' | 'light' | 'dark';

const storageKey = 'portfolio-theme';

function applyTheme(theme: Theme) {
  if (theme === 'system') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.dataset['theme'] = theme;
  }

  try {
    if (theme === 'system') {
      window.localStorage.removeItem(storageKey);
    } else {
      window.localStorage.setItem(storageKey, theme);
    }
  } catch {
    // The selected appearance still applies when storage is unavailable.
  }
}

export function ThemeSelect() {
  const selectRef = useRef<HTMLSelectElement>(null);

  function transitionTheme(theme: Theme) {
    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => unknown;
    };
    if (transitionDocument.startViewTransition) {
      transitionDocument.startViewTransition(() => applyTheme(theme));
    } else {
      applyTheme(theme);
    }
  }

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') {
        if (selectRef.current) selectRef.current.value = saved;
        applyTheme(saved);
      }
    } catch {
      // Keep the system theme if browser storage is unavailable.
    }
  }, []);

  return (
    <label className="theme-select-label">
      <span className="sr-only">Color theme</span>
      <select
        ref={selectRef}
        className="theme-select"
        defaultValue="system"
        onChange={(event) => {
          const nextTheme = event.currentTarget.value as Theme;
          transitionTheme(nextTheme);
        }}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
