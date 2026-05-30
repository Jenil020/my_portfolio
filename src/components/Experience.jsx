import { experiences } from '../data';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-scroll"
      style={{ background: '#141414', padding: '6rem 0' }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 3rem' }}>
        <SectionHeader eyebrow="Where I've worked" title="Experience" />

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '1.5rem' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', top: 0, bottom: 0, left: 0,
            width: '1px',
            background: 'linear-gradient(to bottom, #059669, rgba(5,150,105,0.1))',
          }} />

          {experiences.map((exp, i) => (
            <ExpItem key={i} exp={exp} last={i === experiences.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExpItem({ exp, last }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{
      position: 'relative',
      marginBottom: last ? 0 : '2.5rem',
      paddingLeft: '2rem',
    }}>
      {/* Dot */}
      <div style={{
        position: 'absolute', left: '-1.5rem', top: '1.4rem',
        width: '10px', height: '10px', borderRadius: '50%',
        background: '#10b981',
        border: '2px solid #141414',
        boxShadow: '0 0 0 3px rgba(52,211,153,0.15)',
        transform: 'translateX(-4px)',
      }} />

      {/* Card */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: '#1e1e1e',
          border: `1px solid ${hovered ? 'rgba(52,211,153,0.25)' : 'rgba(255,255,255,0.07)'}`,
          borderRadius: '12px',
          padding: '1.75rem',
          transition: 'border-color 0.3s, transform 0.25s',
          transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        }}
      >
        {/* Top row */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', flexWrap: 'wrap',
          gap: '0.5rem', marginBottom: '0.5rem',
        }}>
          <span style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f0f0f0' }}>
            {exp.role}
          </span>
          <span style={{
            fontSize: '0.72rem', fontWeight: 600,
            letterSpacing: '0.07em', color: '#34d399',
            background: 'rgba(52,211,153,0.07)',
            border: '1px solid rgba(52,211,153,0.2)',
            padding: '0.25rem 0.75rem', borderRadius: '100px',
            whiteSpace: 'nowrap',
          }}>
            {exp.period}
          </span>
        </div>

        {/* Company & type */}
        <div style={{
          fontSize: '0.85rem', color: '#10b981',
          fontWeight: 500, marginBottom: '0.85rem',
        }}>
          {exp.company}
          <span style={{ color: '#444', margin: '0 0.5rem' }}>·</span>
          <span style={{ color: '#555' }}>{exp.type}</span>
        </div>

        {/* Description */}
        <p style={{ fontSize: '0.88rem', color: '#7a7a7a', lineHeight: 1.8 }}>
          {exp.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1.1rem' }}>
          {exp.tags.map((t, i) => (
            <span key={i} style={{
              fontSize: '0.72rem', fontWeight: 600,
              color: '#059669',
              background: 'rgba(5,150,105,0.08)',
              border: '1px solid rgba(5,150,105,0.18)',
              padding: '0.2rem 0.6rem', borderRadius: '4px',
              letterSpacing: '0.04em',
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
