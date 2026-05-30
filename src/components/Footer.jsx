import { personal } from '../data';

export default function Footer() {
  return (
    <>
      {/* Contact CTA Band */}
      <section
        id="contact"
        style={{
          background: '#1a1a1a',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          padding: '5rem 3rem',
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
      <footer style={{
        background: '#141414',
        padding: '1.75rem 3rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '1rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        <a href="#about" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.2rem', fontWeight: 700,
          color: '#34d399', textDecoration: 'none',
        }}>
          MJ.
        </a>
        <p style={{ fontSize: '0.78rem', color: '#444' }}>
          © {new Date().getFullYear()} Malaviya Jenil · Built with React & Tailwind CSS
        </p>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {[
            { label: 'GH', href: personal.github },
            { label: 'LI', href: personal.linkedin },
            { label: '✉', href: `mailto:${personal.email}` },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
               style={{
                 width: '34px', height: '34px',
                 border: '1px solid rgba(255,255,255,0.07)', borderRadius: '6px',
                 display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                 color: '#555', fontSize: '0.7rem', fontWeight: 700,
                 textDecoration: 'none',
                 transition: 'border-color 0.2s, color 0.2s',
               }}
               onMouseEnter={e => { e.target.style.borderColor='#059669'; e.target.style.color='#34d399'; }}
               onMouseLeave={e => { e.target.style.borderColor='rgba(255,255,255,0.07)'; e.target.style.color='#555'; }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}
