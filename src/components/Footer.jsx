import { personal } from '../data';

export default function Footer() {
  return (
    <>
      {/* Contact CTA Band */}
      <section
        id="contact"
        className="footer-cta"
        style={{
          background: '#1a1a1a',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          textAlign: 'center',
          position: 'relative', overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(52,211,153,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
          <span style={{
            fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em',
            textTransform: 'uppercase', color: '#34d399', display: 'block',
            marginBottom: '1rem',
          }}>
            Let's collaborate
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700, color: '#f0f0f0',
            lineHeight: 1.15, marginBottom: '1.25rem',
          }}>
            Have a project in mind?
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.8, marginBottom: '2.5rem' }}>
            I'm open to full-time roles, freelance work, and exciting AI/ML collaborations.
            Let's build something impactful together.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href={`mailto:${personal.email}`}
              style={{
                padding: '0.8rem 2.2rem',
                background: '#10b981', color: '#052e1c',
                fontWeight: 700, fontSize: '0.9rem',
                border: 'none', borderRadius: '4px',
                textDecoration: 'none',
                transition: 'background 0.2s',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={e => e.target.style.background = '#34d399'}
              onMouseLeave={e => e.target.style.background = '#10b981'}
            >
              Say Hello →
            </a>
            <a
              href={personal.linkedin}
              target="_blank" rel="noreferrer"
              style={{
                padding: '0.8rem 2rem',
                background: 'transparent', color: '#f0f0f0',
                fontWeight: 500, fontSize: '0.9rem',
                border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px',
                textDecoration: 'none',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => { e.target.style.borderColor='#059669'; e.target.style.color='#34d399'; }}
              onMouseLeave={e => { e.target.style.borderColor='rgba(255,255,255,0.1)'; e.target.style.color='#f0f0f0'; }}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <footer className="footer-bar" style={{
        background: '#141414',
      }}>
        <a href="#about" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.2rem', fontWeight: 700,
          color: '#34d399', textDecoration: 'none',
        }}>
          MJ.
        </a>
        <p style={{ fontSize: '0.78rem', color: '#444' }}>
          © {new Date().getFullYear()} Malaviya Jenil. All rights reserved
        </p>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {[
            {
              name: 'GitHub',
              href: personal.github,
              icon: (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M12 0.5C5.4 0.5 0 5.9 0 12.5c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.4 2 1.4 1.1 1.9 2.8 1.4 3.5 1.1.1-.9.4-1.4.7-1.7-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.3-3.3-.1-.3-.6-1.6.1-3.3 0 0 1-.3 3.3 1.3.9-.3 1.8-.4 2.7-.4s1.8.1 2.7.4c2.3-1.6 3.3-1.3 3.3-1.3.7 1.7.3 3 .1 3.3.8.9 1.3 2 1.3 3.3 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.3v3.4c0 .3.2.7.8.6 4.8-1.6 8.2-6.1 8.2-11.4C24 5.9 18.6.5 12 .5Z" />
                </svg>
              ),
            },
            {
              name: 'LinkedIn',
              href: personal.linkedin,
              icon: (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M20.5 20.5h-3.6v-5.7c0-1.4-.1-3.2-2-3.2-2 0-2.3 1.6-2.3 3.1v5.8h-3.6V9h3.5v1.6h.1c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.4 2.4 4.4 5.5v6.7ZM5.4 7.7c-1.2 0-2.1-1-2.1-2.2S4.2 3.2 5.4 3.2s2.1 1 2.1 2.2-1 2.3-2.1 2.3Zm1.8 12.8H3.6V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.8v20.4C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.8V1.8C24 .8 23.2 0 22.2 0Z" />
                </svg>
              ),
            },
            {
              name: 'Email',
              href: `mailto:${personal.email}`,
              icon: (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4.2-8 4.8-8-4.8V6l8 4.8L20 6v2.2Z" />
                </svg>
              ),
            },
          ].map(s => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer"
               aria-label={s.name}
               style={{
                 width: '34px', height: '34px',
                 border: '1px solid rgba(255,255,255,0.07)', borderRadius: '6px',
                 display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                 color: '#555', fontSize: '0', fontWeight: 700,
                 textDecoration: 'none',
                 transition: 'border-color 0.2s, color 0.2s',
               }}
               onMouseEnter={e => { e.currentTarget.style.borderColor='#059669'; e.currentTarget.style.color='#34d399'; }}
               onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.color='#555'; }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}
