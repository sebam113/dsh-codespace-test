// Education: sección Formación académica y certificaciones.

import { Section } from '../layout/Section';
import { education, certifications } from '../../content/education';

export function Education() {
  return (
    <Section id="formacion" title="Formación" className="education">
      <div className="education__block">
        <h3 className="education__sub">Formación académica</h3>
        <ul className="education__list">
          {education.map((e) => (
            <li key={e.institution + e.program} className="education__item">
              <div className="education__item-top">
                <strong className="education__program">{e.program}</strong>
                <span className="education__period">{e.period}</span>
              </div>
              <p className="education__institution">
                {e.institution} — {e.status}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="education__block education__block--certs">
        <h3 className="education__sub">Certificaciones</h3>
        <ul className="education__list">
          {certifications.map((c) => (
            <li key={c.name + c.date} className="education__item">
              <strong className="education__program">{c.name}</strong>
              <span className="education__period">
                {c.platform} · {c.date}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
