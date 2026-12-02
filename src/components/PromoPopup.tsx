import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { promo } from '../data/content';
import { asset } from '../asset';

const KEY = 'bdm-promo-vue';

/**
 * Popup publicitaire de la page d'accueil (réglages : `promo` dans src/data/content.ts).
 * Se ferme avec ✕, « Plus tard », la touche Échap ou un clic à côté.
 */
export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Apparition après un court délai (une seule fois par visite si frequency = 'session').
  useEffect(() => {
    if (!promo.active) return;
    if (promo.frequency === 'session' && sessionStorage.getItem(KEY)) return;
    const t = setTimeout(() => {
      lastFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
      sessionStorage.setItem(KEY, '1');
    }, promo.delayMs);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setLeaving(true);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      setOpen(false);
      setLeaving(false);
      lastFocus.current?.focus?.();
    }, reduce ? 0 : 220);
  };

  // Pendant l'ouverture : Échap, focus gardé dans la fenêtre, page bloquée en arrière-plan.
  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const box = document.getElementById('promo-dialog');
        const items = box?.querySelectorAll<HTMLElement>('a[href]:not([tabindex="-1"]), button');
        if (!items?.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[70] grid place-items-center p-4 sm:p-6 ${leaving ? 'animate-[promoFadeOut_.22s_ease-in_both]' : 'animate-[promoFade_.3s_ease-out_both]'}`}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div className="pointer-events-none absolute inset-0 bg-bdm-abyss/70 backdrop-blur-sm" />
      {promo.poster ? (
        <div
          id="promo-dialog"
          role="dialog"
          aria-modal="true"
          aria-label={promo.posterAlt}
          className={`relative flex w-full max-w-[min(56rem,calc((100svh-11rem)*4/3))] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] sm:rounded-3xl ${leaving ? 'animate-[promoOut_.22s_ease-in_both]' : 'animate-[promoIn_.45s_cubic-bezier(.2,.9,.3,1.2)_both]'}`}
        >
          <Link to={promo.cta.href} onClick={close} tabIndex={-1} className="block">
            <img src={asset(promo.poster)} alt={promo.posterAlt} className="block h-auto w-full" />
          </Link>
          <button
            ref={closeBtn}
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="absolute top-2.5 right-2.5 grid h-10 w-10 place-items-center rounded-full bg-bdm-night/70 text-lg text-white shadow-lg backdrop-blur transition hover:bg-bdm-night focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:outline-none"
          >
            ✕
          </button>
          <div className="flex flex-wrap items-center justify-end gap-3 px-4 py-3.5 sm:px-5">
            <button type="button" onClick={close} className="rounded-full border-[1.5px] border-line px-5 py-2.5 text-sm font-bold whitespace-nowrap text-ink transition hover:bg-bdm-sand">
              Plus tard
            </button>
            <Link to={promo.cta.href} onClick={close} className="rounded-full bg-bdm-green px-5 py-2.5 text-sm font-bold whitespace-nowrap text-white transition hover:bg-[#178233]">
              {promo.cta.label} →
            </Link>
          </div>
        </div>
      ) : (
      <div
        id="promo-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-title"
        aria-describedby="promo-text"
        className={`relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] md:grid-cols-[1fr_1.1fr] ${leaving ? 'animate-[promoOut_.22s_ease-in_both]' : 'animate-[promoIn_.45s_cubic-bezier(.2,.9,.3,1.2)_both]'}`}
      >
        {/* Visuel */}
        <div className="relative isolate flex min-h-44 items-end overflow-hidden bg-gradient-to-br from-bdm-blue to-bdm-night p-6 md:min-h-full">
          {promo.image ? (
            <img src={asset(promo.image)} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          ) : (
            <>
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_25%,rgba(124,224,154,.4),transparent_55%)]" />
              <div className="absolute inset-0 -z-10 stripes opacity-60 [clip-path:polygon(55%_0,100%_0,100%_100%,10%_100%)]" />
              <img src={asset('/logo.png')} alt="" className="absolute top-6 left-6 h-20 rounded-xl bg-white p-2 shadow-lg md:h-24" />
            </>
          )}
          <span className="rounded-md bg-white px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.1em] text-bdm-blue">{promo.tag}</span>
        </div>

        {/* Texte */}
        <div className="relative p-7 sm:p-9">
          <button
            ref={closeBtn}
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="absolute top-3.5 right-3.5 grid h-10 w-10 place-items-center rounded-full text-xl text-muted transition hover:bg-bdm-sand hover:text-ink focus-visible:ring-4 focus-visible:ring-bdm-blue/25 focus-visible:outline-none"
          >
            ✕
          </button>
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-bdm-green">Groupe BDM</span>
          <h2 id="promo-title" className="mt-2.5 mb-3.5 pr-8 text-3xl leading-[1.1] text-bdm-night">{promo.title}</h2>
          <p id="promo-text" className="mb-7 text-muted">{promo.text}</p>
          <div className="flex flex-wrap gap-3">
            <Link to={promo.cta.href} onClick={close} className="rounded-full bg-bdm-green px-6 py-3 font-bold whitespace-nowrap text-white transition hover:bg-[#178233]">
              {promo.cta.label}
            </Link>
            <button type="button" onClick={close} className="rounded-full border-[1.5px] border-line px-6 py-3 font-bold whitespace-nowrap text-ink transition hover:bg-bdm-sand">
              Plus tard
            </button>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
