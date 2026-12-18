// Helper para enlaces externos seguros.
// Siempre target="_blank" con rel="noopener noreferrer" y texto que aclare que abre en nueva pestaña.

export function externalLinkProps(href, children, showExternal = true) {
  return {
    href,
    target: '_blank',
    rel: 'noopener noreferrer',
    children:
      showExternal && typeof children === 'string'
        ? `${children} (abre en nueva pestaña)`
        : children,
  };
}
