// SoftSkills: sección Habilidades blandas con evidencia.

import { Section } from '../layout/Section';
import { softSkills } from '../../content/softSkills';

export function SoftSkills() {
  return (
    <Section id="habilidades-blandas" title="Habilidades blandas" className="soft-skills">
      <ul className="soft-skills__list">
        {softSkills.map((s) => (
          <li key={s.competence} className="soft-skills__item">
            <strong className="soft-skills__competence">{s.competence}</strong>
            <span className="soft-skills__evidence">{s.evidence}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
