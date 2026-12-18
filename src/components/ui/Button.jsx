// Button: usa <a> si tiene href, <button> si no. Variante primary/secondary/ghost.

import { externalLinkProps } from '../../lib/links.js';

export function Button({
  href,
  type = 'button',
  variant = 'primary',
  external = false,
  download = false,
  children,
  disabled = false,
  ...rest
}) {
  const Common =
    'btn btn--' +
    variant +
    ' ' +
    'inline-flex items-center justify-center gap-2 ' +
    'font-medium text-base rounded-md transition-colors ' +
    'focus-visible:outline-none focus-visible:ring-2 ' +
    'focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

  const aria = disabled ? { 'aria-disabled': 'true' } : {};

  if (href) {
    const props = external
      ? externalLinkProps(href, children, true)
      : { href, children };
    return (
      <a
        {...props}
        className={Common}
        download={download ? '' : undefined}
        {...aria}
        {...rest}
      />
    );
  }

  return (
    <button type={type} className={Common} disabled={disabled} {...aria} {...rest}>
      {children}
    </button>
  );
}
