import React, { useEffect, useRef, useState } from 'react';

const skillGroups = [
  {
    category: 'Frontend',
    color: '#00e5a0',
    icon: '◈',
    skills: [
      { name: 'React JS',   level: 75 },
      { name: 'Flutter',    level: 70 },
      { name: 'HTML / CSS', level: 90 },
    ],
  },
  {
    category: 'Backend',
    color: '#0ea5e9',
    icon: '◉',
    skills: [
      { name: 'Spring Boot (Java)', level: 70 },
      { name: 'Django (Python)',    level: 70 },
      { name: 'PHP',                level: 60 },
    ],
  },
  {
    category: 'DevOps & Infra',
    color: '#f59e0b',
    icon: '◆',
    skills: [
      { name: 'Linux (Serveurs)',    level: 60 },
      { name: 'Docker',              level: 60 },
      { name: 'Git / GitHub / Lab',  level: 90 },
    ],
  },
  {
    category: 'Architecture',
    color: '#a78bfa',
    icon: '◇',
    skills: [
      { name: 'Conception logicielle', level: 88 },
      { name: 'Microservices',         level: 82 },
      { name: 'API REST / GraphQL',    level: 90 },
    ],
  },
];

const tools = [
  'React JS', 'Spring Boot', 'Django', 'Flutter', 'Android Studio', 'PHP',
  'Docker', 'Git', 'GitHub', 'GitLab', 'Linux',
  'Java', 'Python', 'PostgreSQL', 'MySQL', 'MongoDB',
  'VS Code', 'IntelliJ', 'Postman', 'Nginx', 'CI/CD',
];

/* ── Barre de compétence animée ── */
function SkillBar({ name, level, color, delay, compact }) {
  const [width, setWidth] = useState(0);
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setWidth(level), delay); obs.disconnect(); }
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ marginBottom: compact ? '0.8rem' : '1.1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: compact ? '0.75rem' : '0.88rem',
          color: 'var(--text)',
          whiteSpace: compact ? 'nowrap' : 'normal',
          overflow: 'hidden', textOverflow: 'ellipsis',
          maxWidth: '75%',
        }}>{name}</span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: compact ? '0.65rem' : '0.72rem',
          color, flexShrink: 0,
        }}>{level}%</span>
      </div>
      <div style={{ height: compact ? '4px' : '5px', background: 'var(--surface2)', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: '3px',
          background: `linear-gradient(90deg, ${color}, ${color}aa)`,
          width: `${width}%`,
          transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: `0 0 8px ${color}55`,
        }} />
      </div>
    </div>
  );
}

/* ── Carte compétence ── */
function SkillCard({ category, color, icon, skills, compact }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--surface)',
        border: `1px solid ${hovered ? color : 'var(--border)'}`,
        borderRadius: '12px',
        padding: compact ? '1.2rem' : '1.8rem',
        transition: 'border-color 0.3s, transform 0.3s, box-shadow 0.3s',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? `0 8px 30px ${color}18` : 'none',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        opacity: hovered ? 1 : 0, transition: 'opacity 0.3s',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: compact ? '1rem' : '1.5rem' }}>
        <span style={{ color, fontSize: compact ? '1rem' : '1.2rem', flexShrink: 0 }}>{icon}</span>
        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: compact ? '0.82rem' : '1rem',
          color: 'var(--text)', lineHeight: 1.2,
        }}>{category}</h3>
      </div>

      {/* Skills */}
      {skills.map((s, i) => (
        <SkillBar key={s.name} {...s} color={color} delay={i * 150} compact={compact} />
      ))}
    </div>
  );
}

/* ── Section principale ── */
export default function Skills() {
  const [screenSize, setScreenSize] = useState('desktop');

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      if (w < 480)       setScreenSize('mobile');
      else if (w < 768)  setScreenSize('mobileLg');
      else if (w < 1024) setScreenSize('tablet');
      else               setScreenSize('desktop');
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const isMobile   = screenSize === 'mobile';
  const isMobileLg = screenSize === 'mobileLg';
  const isTablet   = screenSize === 'tablet';
  const isDesktop  = screenSize === 'desktop';

  // Grille : 2 colonnes sur mobile/mobileLg, 2 sur tablet, 4 sur desktop
  const gridCols = isDesktop ? '4' : '2';
  const compact  = isMobile || isMobileLg;

  return (
    <section id="skills" style={{ padding: isMobile ? '2rem 1rem' : isTablet ? '5rem 1.5rem' : '4rem 2rem', position: 'relative' }}>
      <div style={{ maxWidth: '1500px', margin: '0 0' }}>

        {/* Header */}
        <div style={{ marginBottom: isMobile ? '2rem' : '4rem' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.12em', marginBottom: '0.7rem' }}>
            02. COMPÉTENCES
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: isMobile ? 'clamp(1.6rem, 7vw, 2rem)' : 'clamp(2rem, 5vw, 3rem)',
            letterSpacing: '-0.03em',
          }}>
            Stack &amp; Outils
          </h2>
        </div>

        {/* ── Grille des cartes ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
          gap: isMobile ? '0.75rem' : isTablet ? '1rem' : '1.5rem',
          marginBottom: isMobile ? '2rem' : '4rem',
        }}>
          {skillGroups.map(group => (
            <SkillCard key={group.category} {...group} compact={compact} />
          ))}
        </div>

        {/* ── Cloud d'outils ── */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '12px', padding: isMobile ? '1.2rem' : '2rem 2.5rem',
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: isMobile ? '0.65rem' : '0.72rem',
            color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1.2rem',
          }}>
            // TECHNOLOGIES &amp; OUTILS
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: isMobile ? '0.5rem' : '0.7rem' }}>
            {tools.map(tool => (
              <span key={tool} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: isMobile ? '0.68rem' : '0.75rem',
                padding: isMobile ? '0.3rem 0.65rem' : '0.4rem 0.9rem',
                background: 'var(--surface2)', border: '1px solid var(--border)',
                borderRadius: '4px', color: 'var(--text-dim)',
                transition: 'all 0.2s', cursor: 'default',
              }}
              onMouseEnter={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.color = 'var(--accent)'; e.target.style.background = 'rgba(0,229,160,0.06)'; }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-dim)'; e.target.style.background = 'var(--surface2)'; }}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}