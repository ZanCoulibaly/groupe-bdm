import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { nav, socials, utilityLinks } from '../data/content';
import { digital, segments } from '../data/offers';

// Sous-menu « Nos offres » : les pages par clientèle, puis les services.
const offerLinks = [
  ...segments.map((s) => ({ href: s.path, label: s.label })),
  { href: '/banque-digitale', label: 'Banque digitale' },
  { href: '/conditions-de-banque', label: 'Conditions de banque' },
];
const OFFERS = '/metiers';
import { asset } from '../asset';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ferme le menu mobile quand on change de page.
  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? 'border-b border-line bg-white/95 shadow-[0_10px_30px_-20px_rgba(4,36,63,.4)] backdrop-blur' : 'bg-transparent'}`}>
      <div className={`hidden overflow-hidden transition-all duration-300 lg:block ${scrolled ? 'max-h-0' : 'max-h-10'} ${solid ? 'bg-bdm-night' : 'border-b border-white/15 bg-black/20'}`}>
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs font-semibold text-white/85 lg:px-8">
          <ul className="flex gap-5">
            {utilityLinks.map((l) => <li key={l.href}><Link to={l.href} className="hover:text-white">{l.label}</Link></li>)}
          </ul>
          <div className="flex items-center gap-4">
            {socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.label}</a>)}
            <a href={digital.ebanking} target="_blank" rel="noopener noreferrer" className="rounded-full bg-bdm-green px-3 py-1 font-bold text-white hover:bg-[#178233]">BDMNET · E-banking</a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="Groupe BDM — accueil">
          <span className={`block rounded-xl transition-all duration-300 ${solid ? '' : 'bg-white p-1.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,.5)]'}`}>
            <img src={asset('/logo.png')} alt="" className={`block w-auto transition-all duration-300 ${solid ? 'h-[3.25rem]' : 'h-12'}`} />
          </span>
          {/* <span className="leading-tight">
            <b className={`block font-display text-xl ${solid ? 'text-bdm-blue' : 'text-white'}`}>Groupe BDM</b>
            <span className={`text-[0.7rem] uppercase tracking-[0.08em] ${solid ? 'text-muted' : 'text-[#9DC1E2]'}`}>Banque de Développement du Mali</span>
          </span> */}
        </Link>

        <nav aria-label="Menu principal" className="hidden lg:block">
          <ul className="flex gap-8 text-[0.93rem] font-semibold">
            {nav.map((n) => (
              <li key={n.href} className={n.href === OFFERS ? 'group/menu relative' : undefined}>
                <NavLink
                  to={n.href}
                  className={({ isActive: active }) => {
                    const isActive = active || (n.href === OFFERS && offerLinks.some((l) => pathname === l.href));
                    return `group relative py-1.5 transition ${solid ? (isActive ? 'text-bdm-blue' : 'text-ink hover:text-bdm-blue') : isActive ? 'text-white' : 'text-white/90 hover:text-white'}`;
                  }}
                >
                  {({ isActive: active }) => (
                    <>
                      {n.label}
                      {n.href === OFFERS && <span aria-hidden="true" className="ml-1 text-xs">▾</span>}
                      <span className={`absolute bottom-0 left-0 h-0.5 bg-bdm-green transition-all duration-300 group-hover:w-full ${active || (n.href === OFFERS && offerLinks.some((l) => pathname === l.href)) ? 'w-full' : 'w-0'}`} />
                    </>
                  )}
                </NavLink>
                {n.href === OFFERS && (
                  <div className="invisible absolute top-full left-1/2 w-72 -translate-x-1/2 pt-4 opacity-0 transition duration-200 group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100">
                    <ul className="overflow-hidden rounded-xl border border-line bg-white py-2 shadow-[0_20px_40px_-18px_rgba(4,36,63,.45)]">
                      {offerLinks.map((l, i) => (
                        <li key={l.href} className={i === segments.length ? 'mt-2 border-t border-line pt-2' : undefined}>
                          <NavLink to={l.href} className={({ isActive }) => `block px-5 py-2.5 text-sm transition hover:bg-bdm-sand hover:text-bdm-blue ${isActive ? 'text-bdm-blue' : 'text-ink'}`}>
                            {l.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden rounded-full bg-bdm-green px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#178233] sm:inline-flex">
            Nous contacter
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className={`grid h-11 w-11 place-items-center rounded-full text-2xl lg:hidden ${solid ? 'text-bdm-blue' : 'text-white'}`}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Menu mobile" className="border-t border-line bg-white px-6 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.href}>
                <NavLink to={n.href} className={({ isActive }) => `block border-b border-line py-3.5 font-semibold ${isActive ? 'text-bdm-blue' : 'text-ink'}`}>
                  {n.label}
                </NavLink>
                {n.href === OFFERS && (
                  <ul className="border-b border-line py-2 pl-4">
                    {offerLinks.map((l) => (
                      <li key={l.href}>
                        <NavLink to={l.href} className={({ isActive }) => `block py-2 text-sm ${isActive ? 'text-bdm-blue' : 'text-muted'}`}>{l.label}</NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {utilityLinks.map((l) => <li key={l.href}><Link to={l.href} className="text-muted hover:text-bdm-blue">{l.label}</Link></li>)}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex rounded-full bg-bdm-green px-5 py-3 text-sm font-bold text-white">Nous contacter</Link>
            <a href={digital.ebanking} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border-[1.5px] border-bdm-blue px-5 py-3 text-sm font-bold text-bdm-blue">BDMNET · E-banking</a>
          </div>
        </nav>
      )}
    </header>
  );
}
