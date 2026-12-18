// Languages: sección Idiomas. Lista simple, sin barras ni porcentajes.

import { Section } from '../layout/Section';
import { languages } from '../../content/education';

export function Languages() {
  return (
    <Section id="idiomas" title="Idiomas" className="languages">
      <ul className="languages__list">
        {languages.map((l) => (
          <li key={l.name} className="languages__item">
            <strong className="languages__name">{l.name}</strong>
            <span className="languages__level">{l.level}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
