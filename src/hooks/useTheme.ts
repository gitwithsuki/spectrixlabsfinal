import { useSyncExternalStore } from 'react';

export type Theme = 'dark' | 'light';

/** Same key the lab pages use, so the choice follows the user across the whole site. */
const KEY = 'spectrix-theme';
const listeners = new Set<() => void>();

function read(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function setTheme(next: Theme) {
  const root = document.documentElement;
  root.classList.add('theme-anim');
  root.setAttribute('data-theme', next);
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* storage unavailable: theme still applies for this visit */
  }
  listeners.forEach((l) => l());
  window.setTimeout(() => root.classList.remove('theme-anim'), 450);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  // Keep other open tabs / lab pages in step with this choice.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      document.documentElement.setAttribute('data-theme', e.newValue === 'light' ? 'light' : 'dark');
      cb();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => 'dark');
  return { theme, toggle: () => setTheme(theme === 'light' ? 'dark' : 'light') };
}
