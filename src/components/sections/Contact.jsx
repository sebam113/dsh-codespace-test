// Contact: sección Contacto. Canales solo si existen (null => se omiten).

import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { ExternalLink } from '../ui/ExternalLink';
import { profile } from '../../content/profile';

export function Contact() {
  return (
    <Section id="contacto" title="Contacto" className="contact">
      <div className="contact__content">
        <p className="contact__intro">
          Disponible para posiciones Junior, Trainee o pasantía en desarrollo de
          aplicaciones, y proyectos freelance.
        </p>
        <div className="contact__channels">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="contact__channel">
              Email: {profile.email}
            </a>
          )}
          {profile.whatsapp && (
            <a href={`https://wa.me/${profile.whatsapp}`} className="contact__channel contact__channel--external">
              WhatsApp (abre en nueva pestaña)
            </a>
          )}
          <ExternalLink href={profile.github} showExternal={true}>
            GitHub: {profile.github}
          </ExternalLink>
        </div>
        <div className="contact__actions">
          <Button href="/cv/sebastian-morales-cv.pdf" download variant="primary">
            Descargar CV (PDF)
          </Button>
        </div>
        <p className="contact__note">
          Email y WhatsApp pendientes de confirmar por el usuario.
        </p>
      </div>
    </Section>
  );
}
