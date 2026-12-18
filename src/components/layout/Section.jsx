// Section: contenedor semántico de sección con id y título (h2 por defecto).
// Prop as permite cambiar la etiqueta contenedora sin romper la semántica.

export function Section({
  id,
  title,
  as = 'section',
  titleTag = 'h2',
  className = '',
  children,
}) {
  const Tag = as === 'section' ? 'section' : 'div';
  const TitleTag = titleTag;
  return (
    <Tag id={id} className={'section ' + className} aria-labelledby={id ? id + '-title' : undefined}>
      {title && (
        <TitleTag id={id ? id + '-title' : undefined} className="section__title">
          {title}
        </TitleTag>
      )}
      <div className="section__inner">{children}</div>
    </Tag>
  );
}
