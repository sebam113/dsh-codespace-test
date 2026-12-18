// Card: superficie con borde y padding. as='section' | 'article' | 'div'.

export function Card({ children, as = 'div', className = '' }) {
  const Tag = as === 'section' ? 'section' : as === 'article' ? 'article' : 'div';
  return (
    <Tag className={'card ' + className}>{children}</Tag>
  );
}
