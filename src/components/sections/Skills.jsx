// Skills: sección Habilidades técnicas. Agrupadas por categoría, cada ítem con estado textual.

import { Section } from '../layout/Section';
import { Badge } from '../ui/Badge';
import { Chip } from '../ui/Chip';
import { skills } from '../../content/skills';

const STATUS_TONE = {
  'Experiencia práctica': 'accent',
  'En aprendizaje': 'warn',
};

export function Skills() {
  return (
    <Section id="habilidades" title="Habilidades técnicas" className="skills">
      <div className="skills__list">
        {skills.map((group) => (
          <div key={group.category} className="skills__group">
            <h4 className="skills__category">{group.category}</h4>
            <div className="skills__items">
              {group.items.map((item) => (
                <div key={item.name} className="skills__item">
                  <span className="skills__name">{item.name}</span>
                  <Badge tone={STATUS_TONE[item.status] || 'neutral'}>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
