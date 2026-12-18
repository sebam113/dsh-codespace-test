// useTheme: gestiona el tema (claro/oscuro/sistema).
// - Lee localStorage con try/catch (modo privado puede bloquearlo).
// - Sin preferencia guardada respeta prefers-color-scheme.
// - Expone el tema efectivo ('light' | 'dark') y una función para alternar.
// El atributo data-theme se aplica en <html> también por el script inline de index.html (anti-FOUC).

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'theme';

function getStoredTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value === 'light' || value === 'dark') return value;
    return null;
  } catch (e) {
    return null;
  }
}

function setStoredTheme(value) {
  try {
    if (value === 'light' || value === 'dark') {
      localStorage.setItem(STORAGE_KEY, value);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (e) {
    // localStorage bloqueado: se ignora, el tema sigue por sistema/data-theme.
  }
}

export function useTheme() {
  const [effective, setEffective] = useState(() => {
    const stored = getStoredTheme();
    if (stored) return stored;
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', effective);
  }, [effective]);

  const systemMedia = useCallback(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      const stored = getStoredTheme();
      if (!stored) setEffective(mq.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    systemMedia();
  }, [systemMedia]);

  const setTheme = useCallback((next) => {
    setStoredTheme(next);
    setEffective(next);
  }, []);

  return { theme: effective, setTheme };
}
