import { useState } from 'react';

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#sobre', label: 'Sobre' },
    { href: '#skills', label: 'Skills' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <header className="navbar" id="navbar">
      <div className="container nav-inner">
        <a href="#hero" className="logo">&lt;Amaral/&gt;</a>
        <nav>
          <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          className="theme-toggle"
          id="themeToggle"
          aria-label="Alternar tema"
          onClick={onToggleTheme}
        >
          {theme === 'light' ? '☀️' : '🌙'}
        </button>
        <button
          className="menu-btn"
          id="menuBtn"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
