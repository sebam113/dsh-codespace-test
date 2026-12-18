// Hero: sección Inicio. Solo un h1 en toda la página (este es el h1).
// Datos de profile.js. Enlaces solo si existen (null => se omiten).

import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { ExternalLink } from '../ui/ExternalLink';
import { profile } from '../../content/profile';

export function Hero() {
  return (
    <Section id="inicio" title={profile.name} titleTag="h1" className="hero">
      <div className="hero__content">
        <p className="hero__role">{profile.role}</p>
        <p className="hero__orientation">{profile.orientation}</p>
        {profile.stack && (
          <p className="hero__stack">{profile.stack}</p>
        )}
        <div className="hero__meta">
          {profile.location && <span className="hero__meta-item">{profile.location}</span>}
          {profile.availability && (
            <span className="hero__meta-item">{profile.availability}</span>
          )}
        </div>
        <div className="hero__actions">
          <Button href="/cv/sebastian-morales-cv.pdf" download variant="primary">
            Descargar CV (PDF)
          </Button>
          <Button variant="secondary">Contacto</Button>
        </div>
        <div className="hero__links">
          <ExternalLink href={profile.github} showExternal={true}>
            GitHub
          </ExternalLink>
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="hero__link hero__link--email">
              {profile.email}
            </a>
          )}
          {profile.whatsapp && (
            <a href={`https://wa.me/${profile.whatsapp}`} className="hero__link hero__link--whatsapp">
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}
