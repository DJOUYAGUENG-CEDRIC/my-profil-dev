import React, { useState, useEffect } from 'react';

const roles = [
  'Développeur Full Stack',
  'React JS · Spring Boot',
  'Flutter · Django · PHP',
  'Architecte Logiciel',
  'DevOps · Linux Expert',
];

/* ─────────────────────────────────────────
   Photo Card
───────────────────────────────────────── */
function PhotoCard({ size }) {
  const isLarge = size === 'large';
  const w = isLarge ? 260 : 180;
  const h = isLarge ? 320 : 230;

  return (
    <div style={{ width: w, height: h, position: 'relative', animation: 'float 5s ease-in-out infinite', flexShrink: 0 }}>
      {/* Corner decorations */}
      {[
        { top: -8,    left: -8,   borderTop:    '2px solid var(--accent)', borderLeft:  '2px solid var(--accent)', width: 22, height: 22 },
        { top: -8,    right: -8,  borderTop:    '2px solid var(--accent)', borderRight: '2px solid var(--accent)', width: 22, height: 22 },
        { bottom: -8, left: -8,   borderBottom: '2px solid var(--accent)', borderLeft:  '2px solid var(--accent)', width: 22, height: 22 },
        { bottom: -8, right: -8,  borderBottom: '2px solid var(--accent)', borderRight: '2px solid var(--accent)', width: 22, height: 22 },
      ].map((s, i) => <div key={i} style={{ position: 'absolute', ...s }} />)}

      {/* Photo container */}
      <div style={{
        width: '100%', height: '100%',
        background: 'linear-gradient(160deg, var(--surface) 0%, var(--surface2) 100%)',
        border: '1px solid var(--border)', borderRadius: '10px',
        overflow: 'hidden', position: 'relative',
      }}>
        {/* Glow */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'radial-gradient(ellipse at 50% 0%, rgba(0,229,160,0.1) 0%, transparent 60%)', pointerEvents: 'none' }} />
        {/* Scan line */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 2, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, rgba(0,229,160,0.2), transparent)', animation: 'scanline 4s linear infinite' }} />
        </div>

        {/* ─ PHOTO : chemin corrigé → fichier dans public/ ─ */}
        <img
          src="/cedric-DWEbwTRI.jpg"
          alt="DJOUYAGUENG SADE CEDRIC"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
          onError={e => { e.target.style.display = 'none'; e.target.nextElementSibling.style.display = 'flex'; }}
        />

        {/* Fallback si image absente */}
        <div style={{ display: 'none', position: 'absolute', inset: 0, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}>
          <svg width={isLarge ? 40 : 30} height={isLarge ? 40 : 30} viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
          </svg>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>// Votre photo ici</p>
        </div>

        {/* Bottom bar */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', zIndex: 3, background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', opacity: 0.5 }} />
      </div>

      {/* Badge bas droite */}
      <div style={{
        position: 'absolute', bottom: isLarge ? -20 : -17, right: isLarge ? -16 : -12,
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px',
        padding: isLarge ? '0.5rem 0.85rem' : '0.35rem 0.65rem',
        fontFamily: 'var(--font-mono)', fontSize: isLarge ? '0.68rem' : '0.58rem',
        color: 'var(--accent)', letterSpacing: '0.03em', whiteSpace: 'nowrap',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)', zIndex: 4,
      }}>
        23 ans · Dschang Cameroun 🇨🇲
      </div>

      {/* Badge haut gauche (desktop seulement) */}
      {isLarge && (
        <div style={{
          position: 'absolute', top: -16, left: -18,
          background: 'var(--surface)', border: '1px solid rgba(14,165,233,0.4)', borderRadius: '8px',
          padding: '0.4rem 0.8rem', fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
          color: 'var(--accent2)', letterSpacing: '0.04em', whiteSpace: 'nowrap',
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)', zIndex: 4,
        }}>
          Full Stack Dev ⚡
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   Hero Section
───────────────────────────────────────── */
export default function Hero() {
  const [roleIdx,    setRoleIdx]    = useState(0);
  const [displayed,  setDisplayed]  = useState('');
  const [typing,     setTyping]     = useState(true);
  const [screenSize, setScreenSize] = useState('desktop');

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      if (w < 600)       setScreenSize('mobile');
      else if (w < 1024) setScreenSize('tablet');
      else               setScreenSize('desktop');
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const target = roles[roleIdx];
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 55);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28);
        return () => clearTimeout(t);
      } else { setRoleIdx((roleIdx + 1) % roles.length); setTyping(true); }
    }
  }, [displayed, typing, roleIdx]);

  const isMobile  = screenSize === 'mobile';
  const isTablet  = screenSize === 'tablet';
  const isDesktop = screenSize === 'desktop';

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      padding: isMobile ? '0 1rem' : isTablet ? '0 2rem' : '0 3rem',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(rgba(0,229,160,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,160,0.025) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
      }} />

      {/* LAYOUT PRINCIPAL */}
      <div style={{
        maxWidth: '1100px', margin: '0 auto', width: '100%',
        paddingTop:    isMobile ? '5.5rem' : '4.5rem',
        paddingBottom: isMobile ? '4.5rem' : '2rem',
        display: 'flex',
        flexDirection: isDesktop ? 'row' : 'column',
        alignItems: 'center',
        justifyContent: isDesktop ? 'space-between' : 'flex-start',
        gap: isMobile ? '2.5rem' : isTablet ? '3.5rem' : '4rem',
      }}>

        {/* Photo en haut sur mobile/tablet */}
        {!isDesktop && (
          <div style={{
            animation: 'fadeIn 1s ease 0.2s forwards', opacity: 0,
            display: 'flex', justifyContent: 'center', width: '100%',
            paddingLeft: isTablet ? '40px' : '25px',
            paddingTop: '10px',
          }}>
            <PhotoCard size={isTablet ? 'large' : 'small'} />
          </div>
        )}

        {/* TEXTE */}
        <div style={{
          flex: 1, minWidth: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: isDesktop ? 'flex-start' : 'center',
          textAlign: isDesktop ? 'left' : 'center',
        }}>
          {/* Badge dispo */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            fontFamily: 'var(--font-mono)', fontSize: isMobile ? '0.63rem' : '0.72rem',
            color: 'var(--accent)', letterSpacing: '0.07em',
            padding: isMobile ? '0.3rem 0.7rem' : '0.35rem 0.9rem',
            border: '1px solid rgba(0,229,160,0.3)', borderRadius: '20px',
            background: 'rgba(0,229,160,0.06)', marginBottom: '1.4rem',
            animation: 'fadeUp 0.6s ease 0.1s forwards', opacity: 0,
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: 'glow-pulse 2s infinite', flexShrink: 0 }} />
            {isMobile ? 'Disponible' : 'Disponible pour de nouveaux projets'}
          </div>

          {/* Nom */}
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 600,
            fontSize: isMobile ? 'clamp(1.9rem, 8vw, 2.5rem)' : isTablet ? 'clamp(2.3rem, 5.5vw, 3.2rem)' : 'clamp(2.8rem, 4vw, 4rem)',
            lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '0.6rem',
            animation: 'fadeUp 0.7s ease 0.2s forwards', opacity: 0, wordBreak: 'break-word',
          }}>
            DJOUYAGUENG<br />
            <span style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              CEDRIC
            </span>
          </h1>

          {/* Rôle animé */}
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: isMobile ? 'clamp(0.78rem, 3vw, 0.92rem)' : isTablet ? '1rem' : 'clamp(0.95rem, 1.6vw, 1.2rem)',
            color: 'var(--text-dim)', marginBottom: '1.4rem', minHeight: '1.8rem',
            animation: 'fadeUp 0.7s ease 0.35s forwards', opacity: 0,
          }}>
            <span style={{ color: 'var(--accent2)' }}>&gt; </span>
            {displayed}
            <span style={{ animation: 'blink 0.9s infinite', color: 'var(--accent)' }}>█</span>
          </div>

          {/* Description */}
          <p style={{
            fontSize: isMobile ? '0.88rem' : '1rem',
            color: 'var(--text-dim)',
            maxWidth: isDesktop ? '490px' : '560px',
            lineHeight: 1.8, marginBottom: '2rem',
            animation: 'fadeUp 0.7s ease 0.5s forwards', opacity: 0,
          }}>
            Développeur Full Stack passionné, 23 ans. Je conçois des applications
            web &amp; mobiles robustes et scalables, du frontend au backend,
            en passant par l'infra Linux &amp; DevOps.
          </p>

          {/* CTA */}
          <div style={{
            display: 'flex', gap: '0.8rem', flexWrap: 'wrap',
            justifyContent: isDesktop ? 'flex-start' : 'center',
            animation: 'fadeUp 0.7s ease 0.65s forwards', opacity: 0,
            width: isMobile ? '100%' : 'auto',
          }}>
            <a href="#projects" style={{
              padding: isMobile ? '0.75rem 1.2rem' : '0.9rem 2rem',
              background: 'var(--accent)', color: '#000',
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: isMobile ? '0.82rem' : '0.88rem',
              borderRadius: '6px', transition: 'all 0.25s', whiteSpace: 'nowrap',
              flex: isMobile ? '1' : 'none', textAlign: 'center',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,229,160,0.35)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              Voir mes projets →
            </a>
            <a href="#contact" style={{
              padding: isMobile ? '0.75rem 1.2rem' : '0.9rem 2rem',
              border: '1px solid var(--border)', color: 'var(--text)',
              fontFamily: 'var(--font-display)', fontWeight: 600,
              fontSize: isMobile ? '0.82rem' : '0.88rem',
              borderRadius: '6px', background: 'var(--surface)', transition: 'all 0.25s', whiteSpace: 'nowrap',
              flex: isMobile ? '1' : 'none', textAlign: 'center',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)'; }}>
              Me contacter
            </a>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex', gap: isMobile ? '1.5rem' : '2.5rem',
            marginTop: isMobile ? '2rem' : '3rem',
            animation: 'fadeUp 0.7s ease 0.8s forwards', opacity: 0,
            flexWrap: 'wrap', justifyContent: isDesktop ? 'flex-start' : 'center',
          }}>
            {[{ val: '5+', label: 'Langages' }, { val: '3+', label: "Ans d'exp." }, { val: '10+', label: 'Projets' }].map(({ val, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: isMobile ? '1.4rem' : '1.8rem', color: 'var(--accent)', lineHeight: 1 }}>{val}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--text-muted)', letterSpacing: '0.06em', marginTop: '0.3rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo à droite sur desktop */}
        {isDesktop && (
          <div style={{ animation: 'fadeIn 1s ease 0.4s forwards', opacity: 0, flexShrink: 0, paddingLeft: '20px' }}>
            <PhotoCard size="large" />
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
        display: isMobile ? 'none' : 'flex',
        flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
        fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
        color: 'var(--text-muted)', letterSpacing: '0.1em',
        animation: 'fadeIn 1s ease 1.5s forwards', opacity: 0,
      }}>
        SCROLL
        <div style={{ width: 1, height: 32, background: 'linear-gradient(to bottom, var(--accent), transparent)', animation: 'float 2s ease-in-out infinite' }} />
      </div>
    </section>
  );
}