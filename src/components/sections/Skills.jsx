// Skills: sección Habilidades técnicas. Agrupadas por categoría, solo nombres de tecnologías.

import { Section } from '../layout/Section';
import { skills } from '../../content/skills';

export function Skills() {
  return (
    <Section id="habilidades" title="Habilidades técnicas" className="skills">
      <div className="skills__list">
        {skills.map((group) => (
          <div key={group.category} className="skills__group">
            <h4 className="skills__category">{group.category}</h4>
            <div className="skills__items">
              {group.items.map((item) => (
                <span key={item.name} className="skills__name">
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
