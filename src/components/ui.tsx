import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { useReveal } from '../hooks/useReveal';
import type { IconName } from '../data/content';
import { asset } from '../asset';

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div', id }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'article' | 'li'; id?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <Tag ref={ref as never} id={id} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] ${light ? 'text-bdm-mint' : 'text-bdm-green'}`}>
      <span className={`h-[3px] w-7 rounded ${light ? 'bg-bdm-mint' : 'bg-bdm-green'}`} />
      {children}
    </span>
  );
}

export function SectionHead({ eyebrow, title, text, light = false, more }: { eyebrow: string; title: string; text?: string; light?: boolean; more?: { to: string; label: string } }) {
  return (
    <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-3xl">
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
        <h2 className={`mt-3.5 mb-4 text-4xl leading-[1.1] md:text-5xl ${light ? 'text-white' : 'text-bdm-night'}`}>{title}</h2>
        {text && <p className={`text-lg ${light ? 'text-[#A9C2DA]' : 'text-muted'}`}>{text}</p>}
      </div>
      {more && <MoreLink to={more.to} light={light}>{more.label}</MoreLink>}
    </Reveal>
  );
}

export function MoreLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-2 font-bold transition hover:gap-3 ${light ? 'text-bdm-mint' : 'text-bdm-blue'}`}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Titre de l'onglet du navigateur. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — Groupe BDM` : "Groupe BDM — La banque de l'intégration ouest-africaine";
  }, [title]);
}

/** Bandeau d'en-tête des pages intérieures (fond sombre : le menu reste lisible en haut de page). */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: ReactNode }) {
  usePageTitle(eyebrow);
  return (
    <section className="relative isolate overflow-hidden bg-bdm-night pt-40 pb-20 text-white md:pt-48 md:pb-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,#0C65A9_0%,#073F6B_35%,#04243F_70%)]" />
      <div className="pointer-events-none absolute -right-20 -bottom-20 -z-10 h-80 w-80 stripes opacity-40 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-[#9DC1E2]">
          <Link to="/" className="hover:text-white">Accueil</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span aria-current="page" className="text-white">{eyebrow}</span>
        </nav>
        <div className="max-w-3xl animate-[heroIn_.9s_ease-out_both]">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-4 mb-5 text-4xl leading-[1.08] md:text-6xl">{title}</h1>
          {text && <p className="text-lg text-[#D4E3F1]">{text}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

const paths: Record<IconName, ReactNode> = {
  person: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>),
  briefcase: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3" /></>),
  bank: <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" />,
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>),
  shield: <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
};

export function Icon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/** Photo plein cadre (parent en position relative). Si le fichier est absent, rien n'est affiché : le fond du parent reste visible. */
export function Photo({ src, alt = '', className = '' }: { src?: string; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return <img src={asset(src)} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={`absolute inset-0 h-full w-full object-cover ${className}`} />;
}
