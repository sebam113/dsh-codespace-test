// ExternalLink: enlace externo con atributos seguros y texto aclaratorio.

import { externalLinkProps } from '../../lib/links.js';

export function ExternalLink({ href, children, showExternal = true }) {
  const props = externalLinkProps(href, children, showExternal);
  return <a {...props} />;
}
