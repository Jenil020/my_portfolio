import { personal, stats } from '../data';

export default function Hero() {
  return (
    <section
      id="about"
      className="section-scroll"
      style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        padding: '0',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Grid background */}
      <div className="grid-pattern" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Radial glow — centered on right side where avatar is */}
      <div style={{
        position: 'absolute',
        width: '600px', height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(52,211,153,0.07) 0%, transparent 70%)',
        top: '50%', right: '-100px',
        transform: 'translateY(-50%)',
        pointerEvents: 'none',
      }} />

      {/* Full-width two-column layout */}
      <div style={{
        position: 'relative',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0',
        minHeight: '100vh',
      }}>

        {/* ── LEFT COLUMN ── */}
        <div style={{
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: '8rem 4rem 6rem 5rem',
          borderRight: '1px solid rgba(255,255,255,0.05)',
        }}>


          {/* Eyebrow */}
          <div className="animate-fade-up-delay-1" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em',
            textTransform: 'uppercase', color: '#10b981',
            marginBottom: '1.15rem',
          }}>
            <span style={{ width: '28px', height: '1px', background: '#059669', display: 'inline-block' }} />
            {personal.tagline}
          </div>

          {/* Name */}
          <h1 className="animate-fade-up-delay-2 font-serif" style={{
            fontSize: 'clamp(2.8rem, 4.5vw, 5rem)',
            fontWeight: 700, lineHeight: 1.03,
            color: '#f0f0f0', marginBottom: '0.6rem',
          }}>
            {personal.name.split(' ')[0]}
            <br />
            <span style={{ color: '#34d399' }}>{personal.name.split(' ')[1]}</span>
          </h1>

          {/* Title */}
          <p className="animate-fade-up-delay-2 font-serif" style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.35rem)',
            fontWeight: 400, color: '#666',
            marginBottom: '1.75rem', letterSpacing: '0.01em',
          }}>
            {personal.title}
          </p>

          {/* Bio */}
          <p className="animate-fade-up-delay-3" style={{
            fontSize: '0.95rem', color: '#6a6a6a',
            lineHeight: 1.9, marginBottom: '2.5rem',
          }}>
            {personal.bio}
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up-delay-4"
               style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a href="#projects" style={btnPrimary}
               onMouseEnter={e => e.currentTarget.style.background = '#34d399'}
               onMouseLeave={e => e.currentTarget.style.background = '#10b981'}>
              View My Work →
            </a>
            <a href={`mailto:${personal.email}`} style={btnOutline}
               onMouseEnter={e => { e.currentTarget.style.borderColor='#059669'; e.currentTarget.style.color='#34d399'; }}
               onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.1)'; e.currentTarget.style.color='#f0f0f0'; }}>
              Get In Touch
            </a>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex', gap: '1.5rem', flexWrap: 'wrap',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}>
            {stats.map((s, i) => (
              <div key={i}>
                <span className="font-serif" style={{
                  display: 'block',
                  fontSize: '2rem', fontWeight: 700, color: '#34d399', lineHeight: 1,
                }}>
                  {s.number}
                </span>
                <span style={{ fontSize: '0.76rem', color: '#555', fontWeight: 500, letterSpacing: '0.05em' }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div style={{
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center',
          padding: '0rem 5rem 6rem 4rem',
          gap: '1rem',
        }}>

          {/* Avatar ring + image */}
          <div style={{ position: 'relative' , marginTop: '1.5rem',}}>
            {/* Outer decorative ring */}
            <div style={{
              width: '340px', height: '340px',
              borderRadius: '50%',
              border: '1px solid rgba(52,211,153,0.2)',
              position: 'absolute',
              top: '50%', left: '50%',
              transform: 'translate(-50%,-50%)',
              animation: 'spin 18s linear infinite',
            }} />
            {/* Dashed orbit ring */}
            <div style={{
              width: '380px', height: '380px',
              borderRadius: '50%',
              border: '1px dashed rgba(52,211,153,0.1)',
              position: 'absolute',
              top: '50%', left: '50%',
              transform: 'translate(-50%,-50%)',
              animation: 'spin 28s linear infinite reverse',
            }} />

            {/* Orbit dot */}
            <div style={{
              position: 'absolute',
              width: '10px', height: '10px',
              borderRadius: '50%',
              background: '#34d399',
              boxShadow: '0 0 12px rgba(52,211,153,0.6)',
              top: '10px', left: '50%',
              transformOrigin: '0 150px',
              animation: 'spin 18s linear infinite',
              marginLeft: '-5px',
            }} />

            {/* Avatar circle */}
            <div style={{
              width: '280px', height: '280px',
              borderRadius: '50%',
              border: '2px solid rgba(52,211,153,0.3)',
              background: 'linear-gradient(135deg, #1e2e28 0%, #1a1a1a 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden',
              boxShadow: '0 0 60px rgba(52,211,153,0.08), inset 0 0 40px rgba(0,0,0,0.4)',
            }}>
              {/* Initials as placeholder — replace src with your real photo */}
              
                <img src="/pic2.jpeg" alt="Malaviya Jenil"
  style={{ width:'100%', height:'100%', objectFit:'cover', borderRadius:'50%' }} />
              
            </div>
          </div>

          {/* Info cards below avatar */}
          <div style={{
            display: 'flex', flexDirection: 'column', gap: '0.75rem',
            width: '100%', maxWidth: '320px',
            marginTop: '3rem',
          }}>

            {/* Focus area cards */}
            {[
              { icon: '🤖', label: 'AI & ML Engineer', sub: 'RAG · LLMs · Fine-Tuning' },
              { icon: '🌐', label: 'Full Stack (MERN)', sub: 'React · Node · MongoDB' },
              { icon: '☁️', label: 'Cloud & MLOps', sub: 'AWS · Docker · MLflow' },
            ].map((item, i) => (
              <InfoCard key={i} item={item} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
      `}</style>
    </section>
  );
}

function InfoCard({ item }) {
  const [hovered, setHovered] = (typeof useState !== 'undefined') ? useState(false) : [false, () => {}];
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        background: hovered ? 'rgba(52,211,153,0.05)' : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hovered ? 'rgba(52,211,153,0.2)' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '10px', padding: '0.75rem 1rem',
        transition: 'all 0.25s', cursor: 'default',
      }}
    >
      <div style={{
        width: '36px', height: '36px', borderRadius: '8px',
        background: 'rgba(52,211,153,0.07)',
        border: '1px solid rgba(52,211,153,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1rem', flexShrink: 0,
      }}>
        {item.icon}
      </div>
      <div>
        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e0e0e0', lineHeight: 1.2 }}>
          {item.label}
        </div>
        <div style={{ fontSize: '0.72rem', color: '#555', marginTop: '2px', letterSpacing: '0.03em' }}>
          {item.sub}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';

const btnPrimary = {
  padding: '0.72rem 1.75rem',
  background: '#10b981', color: '#052e1c',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 700, fontSize: '0.88rem',
  border: 'none', borderRadius: '4px',
  cursor: 'pointer', textDecoration: 'none',
  transition: 'background 0.2s',
  display: 'inline-block', letterSpacing: '0.02em',
};

const btnOutline = {
  padding: '0.72rem 1.75rem',
  background: 'transparent', color: '#f0f0f0',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 500, fontSize: '0.88rem',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '4px', cursor: 'pointer', textDecoration: 'none',
  transition: 'border-color 0.2s, color 0.2s',
  display: 'inline-block',
};

const btnGhost = {
  padding: '0.72rem 1.4rem',
  background: 'transparent', color: '#8a8a8a',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 500, fontSize: '0.84rem',
  border: '1px solid rgba(255,255,255,0.07)',
  borderRadius: '4px', cursor: 'pointer', textDecoration: 'none',
  transition: 'border-color 0.2s, color 0.2s',
  display: 'inline-block',
};
