'use client';

import { useSyncExternalStore } from 'react';

type Theme = 'system' | 'light' | 'dark';
const key = 'portfolio-theme';

function subscribe(onChange: () => void) {
  window.addEventListener('portfolio-theme-change', onChange);
  return () => window.removeEventListener('portfolio-theme-change', onChange);
}

function getThemeSnapshot(): Theme {
  try {
    const saved = localStorage.getItem(key);
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  } catch {
    return 'system';
  }
}

function getServerThemeSnapshot(): Theme {
  return 'system';
}

function applyTheme(theme: Theme) {
  if (theme === 'system')
    document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset['theme'] = theme;
  try {
    if (theme === 'system') localStorage.removeItem(key);
    else localStorage.setItem(key, theme);
  } catch {
    // Keep the selected appearance for this page when storage is unavailable.
  }
  window.dispatchEvent(new Event('portfolio-theme-change'));
}

export function ConceptThemeControl() {
  const theme = useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  return (
    <div className="concept-theme" role="group" aria-label="Color appearance">
      {(['light', 'dark', 'system'] as const).map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={theme === item}
          onClick={() => {
            const documentWithTransition = document as Document & {
              startViewTransition?: (callback: () => void) => unknown;
            };
            if (documentWithTransition.startViewTransition) {
              documentWithTransition.startViewTransition(() =>
                applyTheme(item),
              );
            } else applyTheme(item);
          }}
        >
          {item === 'system' ? 'Auto' : item === 'light' ? 'Light' : 'Dark'}
        </button>
      ))}
    </div>
  );
}
