'use client';

import { useSyncExternalStore } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';

type Theme = 'system' | 'light' | 'dark';

const storageKey = 'portfolio-theme';
const themeChanged = 'portfolio-theme-change';

function subscribe(onStoreChange: () => void) {
  window.addEventListener(themeChanged, onStoreChange);
  return () => window.removeEventListener(themeChanged, onStoreChange);
}

function getThemeSnapshot(): Theme {
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  } catch {
    return 'system';
  }
}

function getServerThemeSnapshot(): Theme {
  return 'system';
}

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
  window.dispatchEvent(new Event(themeChanged));
}

export function ThemeSelect() {
  const theme = useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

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

  const icons = {
    light: <Sun aria-hidden="true" size={15} strokeWidth={1.8} />,
    dark: <Moon aria-hidden="true" size={15} strokeWidth={1.8} />,
    system: <Monitor aria-hidden="true" size={15} strokeWidth={1.8} />,
  };

  return (
    <div className="theme-control" role="group" aria-label="Color theme">
      {(['light', 'dark', 'system'] as const).map((item) => (
        <button
          key={item}
          type="button"
          aria-label={
            item === 'system' ? 'Use system theme' : `Use ${item} theme`
          }
          aria-pressed={theme === item}
          title={item === 'system' ? 'System theme' : `${item} theme`}
          onClick={() => transitionTheme(item)}
        >
          {icons[item]}
        </button>
      ))}
    </div>
  );
}
