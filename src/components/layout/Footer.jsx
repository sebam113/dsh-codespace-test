// Footer: año actual, CV, contacto, redes.

import { Button } from '../ui/Button';
import { ExternalLink } from '../ui/ExternalLink';
import { profile } from '../../content/profile';

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          {YEAR} Sebastián Morales — Desarrollador Web Junior
        </p>
        <div className="footer__contact">
          <p className="footer__loc">{profile.location}</p>
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="footer__link">
              {profile.email}
            </a>
          )}
          {profile.whatsapp && (
            <a href={`https://wa.me/${profile.whatsapp}`} className="footer__link">
              WhatsApp
            </a>
          )}
        </div>
        <div className="footer__links">
          <ExternalLink href={profile.github} showExternal={true}>
            GitHub
          </ExternalLink>
        </div>
      </div>
    </footer>
  );
}
