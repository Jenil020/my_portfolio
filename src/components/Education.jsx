import { useState } from 'react';
import { education } from '../data';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section
      id="education"
      className="section-scroll"
      style={{ background: '#141414', padding: '6rem 0' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 3rem' }}>
        <SectionHeader eyebrow="Academic background" title="Education" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {education.map((edu, i) => (
            <EduCard key={i} edu={edu} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EduCard({ edu }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#1e1e1e',
        border: `1px solid ${hovered ? 'rgba(52,211,153,0.25)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: '12px', padding: '1.75rem',
        transition: 'border-color 0.3s, transform 0.25s',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        position: 'relative',
      }}
    >
      {/* Badge */}
      <div style={{
        display: 'inline-block',
        fontSize: '0.67rem', fontWeight: 700,
        letterSpacing: '0.12em', textTransform: 'uppercase',
        color: '#34d399',
        background: 'rgba(52,211,153,0.07)',
        border: '1px solid rgba(52,211,153,0.18)',
        padding: '0.25rem 0.75rem', borderRadius: '4px',
        marginBottom: '1rem',
      }}>
        {edu.badge}
      </div>

      {/* Degree */}
      <h3 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '1.08rem', fontWeight: 600,
        color: '#f0f0f0', lineHeight: 1.35,
        marginBottom: '0.45rem',
      }}>
        {edu.degree}
      </h3>

      {/* School */}
      <div style={{ fontSize: '0.87rem', color: '#10b981', fontWeight: 500, marginBottom: '0.3rem' }}>
        {edu.school}
      </div>

      {/* Period + Grade */}
      <div style={{ fontSize: '0.78rem', color: '#555', marginBottom: '0.85rem' }}>
        {edu.period}{edu.grade ? ` · ${edu.grade}` : ''}
      </div>

      {/* Divider */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.85rem' }}>
        <p style={{ fontSize: '0.83rem', color: '#666', lineHeight: 1.75 }}>
          {edu.desc}
        </p>
      </div>
    </div>
  );
}
