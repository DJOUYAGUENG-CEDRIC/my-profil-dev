import React, { useState, useEffect } from 'react';

const projects = [
  {
    id: 1,
    title: 'GoodImmo',
    subtitle: 'Site web de mise en relation immobilière',
    tags: ['React', 'Spring Boot', 'MySQL'],
    desc: 'Application web de mise en relation entre acheteurs et vendeurs immobiliers. Frontend React, backend Spring Boot, base de données MySQL.',
    color: '#00e5a0',
    status: 'Production',
    link: '#',
    repo: 'https://github.com/DJOUYAGUENG-CEDRIC/GoodImmo',
    repoBack: 'https://github.com/DJOUYAGUENG-CEDRIC/Backend-GoodImmo',
  },
  {
    id: 2,
    title: 'Cineroom',
    subtitle: 'Application de streaming camerounaise',
    tags: ['Flutter', 'Spring Boot', 'NestJS', 'PostgreSQL'],
    desc: 'Application de streaming vidéo pour le marché camerounais développée en microservices. Frontend Flutter, backend Spring Boot & NestJS.',
    color: '#0ea5e9',
    status: 'En développement',
    link: '#',
    repo: 'https://github.com/DJOUYAGUENG-CEDRIC/services',
    repoBack: '#',
  },
  {
    id: 3,
    title: 'Projet 03',
    subtitle: 'Plateforme DevOps / Infra',
    tags: ['Linux', 'Docker', 'Nginx', 'GitLab CI/CD'],
    desc: 'Pipeline CI/CD complet, configuration Nginx, déploiement automatisé, monitoring de serveurs Linux en production.',
    color: '#f59e0b',
    status: 'Terminé',
    link: '#',
    repo: '#',
    repoBack: '#',
  },
  {
    id: 4,
    title: 'Projet 04',
    subtitle: 'API REST / Microservices',
    tags: ['Java', 'Spring Boot', 'Docker', 'GitHub'],
    desc: 'Architecture orientée microservices avec Spring Boot. Discovery service, API Gateway, communication inter-services.',
    color: '#a78bfa',
    status: 'Terminé',
    link: '#',
    repo: '#',
    repoBack: '#',
  },
  {
    id: 5,
    title: ' Ecommerce',
    subtitle: 'site de vente des formations en lignes',
    tags: ['python', 'Django', 'PostgreSQL'],
    desc: 'site de vente des formations en lignes avec un système de paiement intégré et une interface d’administration pour la gestion des produits et des commandes.',
    color: '#00e5a0',
    status: 'En développement',
    link: '#',
    repo: 'https://github.com/DJOUYAGUENG-CEDRIC/ecommerce.git',
    repoBack: 'https://github.com/DJOUYAGUENG-CEDRIC/ecommerce.git',
  },
  {
    id: 6,
    title: 'Gestion de stock',
    subtitle: 'Application de gestion de stock pour une entreprise de distribution',
    tags: ['PHP', 'Laravel', 'MySQL'],
    desc: 'Application web de gestion de stock avec suivi des produits, alertes de réapprovisionnement, et rapports d’inventaire.',
    color: '#0ea5e9',
    status: 'Terminé',
    link: '#',
    repo: 'https://github.com/DJOUYAGUENG-CEDRIC/stock-management.git',
    repoBack: 'https://github.com/DJOUYAGUENG-CEDRIC/stock-management.git',
  },
  {
    id: 7,
    title: 'Report',
    subtitle: 'Analyse de données ',
    tags: ['pyton' ],
    desc: 'Analyse des donnees du marche, prend en entree un tableau excel et genere un rapport de l’analyse du marche avec des graphiques et des recommandations.',
    color: '#f59e0b',
    status: 'Terminé',
    link: '#',
    repo: ' https://github.com/DJOUYAGUENG-CEDRIC/analyse.git',
    repoBack: 'https://github.com/DJOUYAGUENG-CEDRIC/analyse.git',
  },
  {
    id: 8,
    title: 'Jobos',
    subtitle: 'mise en relation',
    tags: ['php', 'laravel', 'boostrap'],
    desc: 'Site de mise en relation des clients et prestataire',
    color: '#a78bfa',
    status: 'Terminé',
    link: '#',
    repo: 'https://github.com/Gabbana237/JobosApi.git',
    repoBack: 'https://github.com/Gabbana237/JobosApi.git',
  }
];

const statusColors = {
  'Production':       '#00e5a0',
  'En développement': '#f59e0b',
  'Terminé':          '#64748b',
};

export default function Projects() {
  const [hovered,    setHovered]    = useState(null);
  const [screenSize, setScreenSize] = useState('desktop');

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      if (w < 500)       setScreenSize('mobile');
      else if (w < 900)  setScreenSize('tablet');
      else               setScreenSize('desktop');
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const isMobile  = screenSize === 'mobile';
  const isTablet  = screenSize === 'tablet';
  const isDesktop = screenSize === 'desktop';

  return (
    <section id="projects" style={{
      padding: isMobile ? '4rem 1rem' : isTablet ? '5rem 1.5rem' : '7rem 2rem',
      position: 'relative',
      width: '100%',
      boxSizing: 'border-box',
      overflowX: 'hidden',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%' }}>

        {/* Header */}
        <div style={{ marginBottom: isMobile ? '2rem' : '4rem' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.12em', marginBottom: '0.7rem' }}>
            03. PROJETS
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 500,
            fontSize: isMobile ? 'clamp(1.6rem, 7vw, 2rem)' : 'clamp(2rem, 5vw, 3rem)',
            letterSpacing: '-0.03em',
          }}>
            Mes Réalisations
          </h2>
        </div>

        {/* Grille projets */}
        <div style={{
          display: 'grid',
          // Mobile : 1 colonne — Tablet : 1 colonne large — Desktop : 2 colonnes
          gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : '1fr',
          gap: isMobile ? '1rem' : '1.5rem',
          width: '100%',
        }}>
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              p={p}
              hovered={hovered}
              setHovered={setHovered}
              isMobile={isMobile}
              isTablet={isTablet}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Carte projet ── */
function ProjectCard({ p, hovered, setHovered, isMobile, isTablet }) {
  const isHovered = hovered === p.id;

  return (
    <div
      onMouseEnter={() => setHovered(p.id)}
      onMouseLeave={() => setHovered(null)}
      style={{
        background: 'var(--surface)',
        border: `1px solid ${isHovered ? p.color : 'var(--border)'}`,
        borderRadius: '12px',
        padding: isMobile ? '1.2rem' : '2rem',
        transition: 'all 0.3s',
        transform: isHovered ? 'translateY(-4px)' : 'none',
        boxShadow: isHovered ? `0 12px 40px ${p.color}15` : 'none',
        position: 'relative', overflow: 'hidden',
        width: '100%', boxSizing: 'border-box',
      }}
    >
      {/* Ligne d'accent en haut */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: `linear-gradient(90deg, transparent, ${p.color}, transparent)`,
        opacity: isHovered ? 1 : 0, transition: 'opacity 0.3s',
      }} />

      {/* Header : numéro + titre + badge status */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: isMobile ? '0.8rem' : '1.2rem',
        gap: '0.5rem',
        flexWrap: 'wrap',
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: p.color, letterSpacing: '0.1em', marginBottom: '0.25rem' }}>
            {String(p.id).padStart(2, '0')}
          </div>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: isMobile ? '1rem' : '1.2rem',
            color: 'var(--text)', lineHeight: 1.2,
          }}>
            {p.title}
          </h3>
          <p style={{
            fontSize: isMobile ? '0.78rem' : '0.85rem',
            color: 'var(--text-dim)', marginTop: '0.2rem',
            lineHeight: 1.3,
          }}>
            {p.subtitle}
          </p>
        </div>

        {/* Badge status */}
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: isMobile ? '0.58rem' : '0.65rem',
          padding: isMobile ? '0.25rem 0.5rem' : '0.3rem 0.7rem',
          background: `${statusColors[p.status]}15`,
          border: `1px solid ${statusColors[p.status]}40`,
          borderRadius: '20px', color: statusColors[p.status],
          letterSpacing: '0.03em', whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          {p.status}
        </span>
      </div>

      {/* Description */}
      <p style={{
        fontSize: isMobile ? '0.82rem' : '0.9rem',
        color: 'var(--text-dim)', lineHeight: 1.7,
        marginBottom: isMobile ? '1rem' : '1.5rem',
      }}>
        {p.desc}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: isMobile ? '1rem' : '1.5rem' }}>
        {p.tags.map(tag => (
          <span key={tag} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: isMobile ? '0.62rem' : '0.7rem',
            padding: isMobile ? '0.2rem 0.5rem' : '0.25rem 0.6rem',
            background: 'var(--surface2)',
            border: '1px solid var(--border)',
            borderRadius: '3px', color: 'var(--text-muted)',
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Liens */}
      <div style={{ display: 'flex', gap: isMobile ? '0.8rem' : '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        {p.link && p.link !== '#' && (
          <a href={p.link} target="_blank" rel="noreferrer" style={{
            fontFamily: 'var(--font-mono)', fontSize: isMobile ? '0.7rem' : '0.75rem',
            color: p.color, display: 'flex', alignItems: 'center', gap: '0.25rem',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            ↗ Voir le projet
          </a>
        )}
        {p.repo && p.repo !== '#' && (
          <a href={p.repo} target="_blank" rel="noreferrer" style={{
            fontFamily: 'var(--font-mono)', fontSize: isMobile ? '0.7rem' : '0.75rem',
            color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            ⌥ Frontend
          </a>
        )}
        {p.repoBack && p.repoBack !== '#' && (
          <a href={p.repoBack} target="_blank" rel="noreferrer" style={{
            fontFamily: 'var(--font-mono)', fontSize: isMobile ? '0.7rem' : '0.75rem',
            color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent2)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            ⌥ Backend
          </a>
        )}
      </div>
    </div>
  );
}