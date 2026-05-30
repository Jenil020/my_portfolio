import { useState, useEffect } from 'react';
import { personal } from '../data';

const navLinks = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: '64px',
        background: scrolled ? 'rgba(20,20,20,0.92)' : 'rgba(20,20,20,0.6)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 3rem',
      }}
    >
      {/* Logo */}
      <a
        href="#about"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.4rem', fontWeight: 700,
          color: '#34d399', textDecoration: 'none',
          letterSpacing: '0.02em',
        }}
      >
        MJ.
      </a>

      {/* Desktop Links */}
      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', alignItems: 'center' }}
          className="hidden md:flex">
        {navLinks.map(link => (
          <li key={link.href}>
            <a href={link.href} style={navLinkStyle}
               onMouseEnter={e => Object.assign(e.target.style, navLinkHover)}
               onMouseLeave={e => Object.assign(e.target.style, navLinkStyle)}>
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a href={personal.resumeUrl}
             style={{
               padding: '0.4rem 1.1rem',
               border: '1px solid #059669',
               borderRadius: '4px',
               color: '#34d399',
               fontSize: '0.8rem',
               fontWeight: 600,
               textDecoration: 'none',
               letterSpacing: '0.06em',
               textTransform: 'uppercase',
               transition: 'background 0.2s',
             }}
             onMouseEnter={e => e.target.style.background = 'rgba(52,211,153,0.08)'}
             onMouseLeave={e => e.target.style.background = 'transparent'}>
            Hire Me
          </a>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        className="md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', color: '#8a8a8a', cursor: 'pointer', fontSize: '1.4rem' }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: '64px', left: 0, right: 0,
          background: 'rgba(20,20,20,0.98)', backdropFilter: 'blur(16px)',
          padding: '1.5rem 2rem',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block', padding: '0.85rem 0',
                color: '#8a8a8a', textDecoration: 'none',
                fontSize: '0.95rem', fontWeight: 500,
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                letterSpacing: '0.04em',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

const navLinkStyle = {
  fontSize: '0.8rem', fontWeight: 500,
  letterSpacing: '0.08em', textTransform: 'uppercase',
  color: '#8a8a8a', textDecoration: 'none',
  transition: 'color 0.2s',
};

const navLinkHover = { ...navLinkStyle, color: '#34d399' };
