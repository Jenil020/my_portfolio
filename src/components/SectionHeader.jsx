export default function SectionHeader({ eyebrow, title }) {
  return (
    <div style={{ marginBottom: '3rem' }}>
      <span style={{
        display: 'block',
        fontSize: '0.7rem', fontWeight: 700,
        letterSpacing: '0.2em', textTransform: 'uppercase',
        color: '#34d399', marginBottom: '0.65rem',
      }}>
        {eyebrow}
      </span>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(1.9rem, 3.5vw, 2.7rem)',
        fontWeight: 700, color: '#f0f0f0',
        lineHeight: 1.15,
      }}>
        {title}
      </h2>
      <div style={{
        width: '44px', height: '3px',
        background: 'linear-gradient(90deg, #10b981, #059669)',
        marginTop: '0.85rem', borderRadius: '2px',
      }} />
    </div>
  );
}
