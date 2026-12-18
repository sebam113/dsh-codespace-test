// SkipLink: primer elemento enfocable, permite saltar al contenido principal.

export function SkipLink({ href = '#contenido', label = 'Saltar al contenido' }) {
  return (
    <a
      href={href}
      className="skip-link"
    >
      {label}
    </a>
  );
}
