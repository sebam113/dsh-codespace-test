// Header: sticky, con logo/nombre, navegación y botón de tema.
// En móvil muestra menú hamburguesa (controlado por Nav).
// El menú móvil se cierra con Escape y con clic fuera (requisito de accesibilidad).

import { useState, useRef, useEffect } from 'react';
import { ExternalLink } from '../ui/ExternalLink';
import { ThemeToggle } from '../ui/ThemeToggle';
import { nav } from '../../content/site';
import { profile } from '../../content/profile';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // Cierra el menú con Escape y con clic fuera del menú y el botón.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu();
    };
    const handleClick = (event) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        btnRef.current &&
        !btnRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClick);
    };
  }, [menuOpen, closeMenu]);

  return (
    <header className="header">
      <div className="header__inner">
        <ExternalLink href="/" showExternal={false}>
          <span className="header__brand">{profile.name}</span>
        </ExternalLink>
        <nav className="header__nav" aria-label="Navegación principal">
          <button
            type="button"
            ref={btnRef}
            className="header__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
            <span className="sr-only">{menuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
          <div
            id="menu-mobile"
            ref={menuRef}
            className={`header__menu-list ${menuOpen ? 'header__menu-list--open' : ''}`}
          >
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="header__menu-link"
                onClick={closeMenu}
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
