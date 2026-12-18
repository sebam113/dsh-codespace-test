// Header: sticky, con logo/nombre, navegación y botón de tema.
// En móvil muestra menú hamburguesa (controlado por Nav).

import { useState } from 'react';
import { ExternalLink } from '../ui/ExternalLink';
import { ThemeToggle } from '../ui/ThemeToggle';
import { nav } from '../../content/site';
import { profile } from '../../content/profile';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner">
        <ExternalLink href="/" showExternal={false}>
          <span className="header__brand">{profile.name}</span>
        </ExternalLink>
        <nav className="header__nav" aria-label="Navegación principal">
          <button
            type="button"
            className="header__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
            <span className="sr-only">{menuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
          <div id="menu-mobile" className={`header__menu-list ${menuOpen ? 'header__menu-list--open' : ''}`}>
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="header__menu-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
