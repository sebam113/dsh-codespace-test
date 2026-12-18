// ThemeToggle: grupo accesible Claro / Oscuro / Sistema.
// Usa role="radiogroup" con radios para estado explícito y accesible.

import { useTheme } from '../../hooks/useTheme';

const OPTIONS = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'system', label: 'Sistema' },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const value = theme === 'light' ? 'light' : theme === 'dark' ? 'dark' : 'system';

  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Tema de color">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={
            'theme-toggle__btn ' +
            (value === opt.value ? 'theme-toggle__btn--active' : '')
          }
          aria-pressed={value === opt.value ? 'true' : 'false'}
          onClick={() => (opt.value === 'system' ? setTheme(null) : setTheme(opt.value))}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
