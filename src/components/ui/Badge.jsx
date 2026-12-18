// Badge: etiqueta de estado con texto obligatorio. Nunca comunica solo con color.

export function Badge({ children, tone = 'neutral', size = 'sm' }) {
  const base =
    'badge inline-flex items-center gap-1.5 rounded-md ' +
    'font-medium text-xs uppercase tracking-tighter ' +
    'border ' +
    'focus-visible:outline-none focus-visible:ring-1';
  const toneMap = {
    neutral: 'badge--neutral',
    accent: 'badge--accent',
    warn: 'badge--warn',
  };
  return (
    <span className={base + ' ' + toneMap[tone]}>{children}</span>
  );
}
