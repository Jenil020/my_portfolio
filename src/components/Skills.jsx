import { skillCategories } from '../data';
import SectionHeader from './SectionHeader';

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-scroll"
      style={{ background: '#1a1a1a', padding: '6rem 0' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 3rem' }}>
        <SectionHeader eyebrow="What I work with" title="Technical Skills" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {skillCategories.map((cat, i) => (
            <SkillCard key={i} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ cat }) {
  return (
    <div
      className="card-hover"
      style={{
        background: '#1e1e1e',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '12px',
        padding: '1.75rem',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.querySelector('.top-bar').style.opacity = '1';
      }}
      onMouseLeave={e => {
        e.currentTarget.querySelector('.top-bar').style.opacity = '0';
      }}
    >
      {/* Top accent bar */}
      <div className="top-bar" style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, #10b981, #059669)',
        opacity: 0, transition: 'opacity 0.3s',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '8px',
          background: 'rgba(52,211,153,0.08)',
          border: '1px solid rgba(52,211,153,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.1rem',
        }}>
          {cat.icon}
        </div>
        <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f0f0f0' }}>
          {cat.name}
        </span>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        {cat.tags.map((tag, j) => (
          <SkillTag key={j} label={tag} />
        ))}
      </div>
    </div>
  );
}

function SkillTag({ label }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '0.28rem 0.7rem',
        background: hovered ? 'rgba(52,211,153,0.09)' : 'rgba(255,255,255,0.04)',
        border: hovered ? '1px solid rgba(52,211,153,0.3)' : '1px solid rgba(255,255,255,0.07)',
        borderRadius: '100px',
        fontSize: '0.76rem', fontWeight: 500,
        color: hovered ? '#34d399' : '#8a8a8a',
        transition: 'all 0.2s', cursor: 'default',
      }}
    >
      {label}
    </span>
  );
}

import { useState } from 'react';
