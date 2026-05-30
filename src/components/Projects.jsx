import { useState } from 'react';
import { projects } from '../data';
import SectionHeader from './SectionHeader';

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-scroll"
      style={{ background: '#1a1a1a', padding: '6rem 0' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 3rem' }}>
        <SectionHeader eyebrow="What I've built" title="Featured Projects" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.5rem',
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}

          {/* "More coming soon" card */}
          <ComingSoonCard />
        </div>

        <p style={{
          textAlign: 'center', marginTop: '2.5rem',
          fontSize: '0.85rem', color: '#555',
        }}>
          More projects will be added soon — stay tuned!
        </p>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#1e1e1e',
        border: `1px solid ${hovered ? 'rgba(52,211,153,0.25)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: '14px',
        overflow: 'hidden',
        transition: 'border-color 0.3s, transform 0.25s, box-shadow 0.3s',
        transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.4)' : 'none',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Image */}
      {project.image && (
        <div style={{
          height: '200px', overflow: 'hidden',
          position: 'relative',
        }}>
          <img
            src={project.image}
            alt={project.name}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transition: 'transform 0.4s',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              filter: 'brightness(0.75)',
            }}
          />
          {/* Image overlay gradient */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, #1e1e1e 0%, transparent 60%)',
          }} />
          {/* Featured badge */}
          {project.featured && (
            <div style={{
              position: 'absolute', top: '12px', left: '12px',
              fontSize: '0.65rem', fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: '#052e1c',
              background: '#34d399',
              padding: '0.25rem 0.65rem',
              borderRadius: '100px',
            }}>
              Featured
            </div>
          )}
        </div>
      )}

      {/* Body */}
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '10px',
            background: 'rgba(52,211,153,0.07)',
            border: '1px solid rgba(52,211,153,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.3rem',
          }}>
            {project.icon}
          </div>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer"
                 style={linkBtnStyle} title="GitHub"
                 onMouseEnter={e => { e.target.style.borderColor='#059669'; e.target.style.color='#34d399'; }}
                 onMouseLeave={e => { e.target.style.borderColor='rgba(255,255,255,0.07)'; e.target.style.color='#555'; }}>
                GH
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer"
                 style={linkBtnStyle} title="Live Demo"
                 onMouseEnter={e => { e.target.style.borderColor='#059669'; e.target.style.color='#34d399'; }}
                 onMouseLeave={e => { e.target.style.borderColor='rgba(255,255,255,0.07)'; e.target.style.color='#555'; }}>
                ↗
              </a>
            )}
          </div>
        </div>

        {/* Name */}
        <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f0f0f0' }}>
          {project.name}
        </div>

        {/* Desc */}
        <p style={{ fontSize: '0.86rem', color: '#7a7a7a', lineHeight: 1.8, flex: 1 }}>
          {project.description}
        </p>

        {/* Stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.stack.map((s, i) => (
            <span key={i} style={{
              fontSize: '0.7rem', fontWeight: 600,
              color: '#555',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              padding: '0.2rem 0.6rem', borderRadius: '4px',
              letterSpacing: '0.03em',
            }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ComingSoonCard() {
  return (
    <div style={{
      background: 'rgba(52,211,153,0.02)',
      border: '1px dashed rgba(52,211,153,0.15)',
      borderRadius: '14px',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '3rem 2rem', textAlign: 'center',
      minHeight: '240px', gap: '0.75rem',
    }}>
      <div style={{
        width: '48px', height: '48px', borderRadius: '12px',
        background: 'rgba(52,211,153,0.06)',
        border: '1px solid rgba(52,211,153,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.5rem', marginBottom: '0.5rem',
      }}>
        ⏳
      </div>
      <div style={{ fontSize: '1rem', fontWeight: 600, color: '#555' }}>
        More Projects Coming
      </div>
      <p style={{ fontSize: '0.82rem', color: '#444', lineHeight: 1.7, maxWidth: '200px' }}>
        Currently building exciting new AI-powered applications. Check back soon!
      </p>
    </div>
  );
}

const linkBtnStyle = {
  width: '32px', height: '32px',
  borderRadius: '6px',
  border: '1px solid rgba(255,255,255,0.07)',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  color: '#555', fontSize: '0.72rem', fontWeight: 700,
  textDecoration: 'none',
  transition: 'border-color 0.2s, color 0.2s',
};
