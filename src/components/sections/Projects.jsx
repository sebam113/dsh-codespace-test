// Projects: sección Proyectos. Renderiza projects.js omitiendo los sin datos útiles.
// Enlaces de repo/demo solo si existen (null => se omiten).

import { Section } from '../layout/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Chip } from '../ui/Chip';
import { ExternalLink } from '../ui/ExternalLink';
import { projects } from '../../content/projects';

const STATUS_TONE = {
  desplegado: 'accent',
  'en-desarrollo': 'warn',
  maqueta: 'neutral',
  omitido: 'neutral',
};

export function Projects() {
  const visible = projects.filter((p) => p.status !== 'omitido');
  return (
    <Section id="proyectos" title="Proyectos" className="projects">
      <div className="projects__grid">
        {visible.map((project) => (
          <Card key={project.id} as="article" className="project-card">
            <div className="project-card__header">
              <h3 className="project-card__title">{project.name}</h3>
              <Badge tone={STATUS_TONE[project.status] || 'neutral'}>
                {project.statusLabel}
              </Badge>
            </div>
            {project.summary && (
              <p className="project-card__summary">{project.summary}</p>
            )}
            {project.technologies && project.technologies.length > 0 && (
              <div className="project-card__tech">
                {project.technologies.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            )}
            <div className="project-card__actions">
              {project.repoUrl && (
                <ExternalLink href={project.repoUrl} showExternal={true}>
                  Ver repositorio
                </ExternalLink>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  className="project-card__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver demo
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
