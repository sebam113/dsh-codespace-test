// About: sección Sobre mi. Texto de profile.js.

import { Section } from '../layout/Section';
import { aboutText } from '../../content/profile';

export function About() {
  const paragraphs = aboutText.split('. ').filter(Boolean);
  return (
    <Section id="sobre-mi" title="Sobre mí" className="about">
      <div className="about__content">
        {paragraphs.map((p, i) => (
          <p key={i} className="about__p">
            {p.endsWith('.') ? p : p + '.'}
          </p>
        ))}
      </div>
    </Section>
  );
}
