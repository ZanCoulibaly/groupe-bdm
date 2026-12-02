import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import Globe3D from './Globe3D';
import { Reveal } from './ui';
import { cities, type City } from '../data/content';
import { asset } from '../asset';

const statusLabel: Record<City['status'], string> = {
  hq: 'Siège du Groupe',
  filiale: 'Filiale',
  succursale: 'Succursale',
  representation: 'Bureau de représentation',
  projet: 'En projet',
};

const statusDot: Record<City['status'], string> = {
  hq: 'bg-bdm-green',
  filiale: 'bg-[#2C8BD6]',
  succursale: 'bg-[#9EC7EB]',
  representation: 'bg-[#9EC7EB]',
  projet: 'bg-bdm-gold',
};

const logoOf = (c: City) => asset(c.logo ?? '/logo.png');

const coords = (c: City) =>
  `${Math.abs(c.lat).toFixed(2)}° ${c.lat >= 0 ? 'N' : 'S'} · ${Math.abs(c.lon).toFixed(2)}° ${c.lon >= 0 ? 'E' : 'O'}`;

const mapsUrl = (c: City) => `https://www.google.com/maps/search/?api=1&query=${c.lat},${c.lon}`;

/**
 * « Où nous trouver » : chaque implantation est une carte cliquable.
 * Au clic, le globe 3D vole jusqu'à la ville et l'étiquette s'y accroche.
 * La ville choisie est gardée dans l'URL (?ville=Dakar) : le lien peut être partagé.
 */
export default function CityExplorer() {
  const [params, setParams] = useSearchParams();
  const found = cities.findIndex((c) => c.name === params.get('ville'));
  const sel = found >= 0 ? found : null;
  const city = sel != null ? cities[sel] : undefined;

  const panel = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);

  const select = (i: number | null) => {
    setParams(i == null ? {} : { ville: cities[i].name }, { replace: true, preventScrollReset: true });
    // Sur mobile, le globe est au-dessus de la liste : on le ramène à l'écran.
    if (i != null && window.matchMedia('(max-width: 1023px)').matches) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setParams({}, { replace: true, preventScrollReset: true });
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setParams]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
      {/* Globe */}
      <div ref={panel} className="scroll-mt-24 lg:order-2">
        <div className="relative h-[420px] overflow-hidden rounded-3xl bg-bdm-abyss text-white sm:h-[520px] lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:max-h-[680px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#0C65A9_0%,#073F6B_35%,#04243F_65%,#021627_100%)]" />
          <Globe3D layout="center" focus={sel} marker={marker} className="absolute inset-0" />

          {/* Étiquette accrochée à la ville (positionnée par le globe) */}
          <div ref={marker} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 opacity-0 transition-opacity duration-300 will-change-transform">
            {city && (
              <div key={city.name} className="absolute bottom-3.5 -left-4 flex w-max max-w-[16rem] animate-[heroIn_.5s_ease-out_both] items-center gap-2.5 rounded-xl bg-white py-1.5 pr-3.5 pl-1.5 text-ink shadow-[0_12px_30px_-10px_rgba(0,0,0,.6)]">
                <img src={logoOf(city)} alt="" className="h-9 w-9 flex-none rounded-lg object-contain" />
                <span className="min-w-0 leading-tight">
                  <b className="block truncate text-sm">{city.flag} {city.name}</b>
                  <span className="block truncate text-xs text-muted">{city.label}</span>
                </span>
              </div>
            )}
            <span className="absolute bottom-0 left-0 h-3.5 w-px bg-white/80" />
          </div>

          {/* Bandeau d'informations */}
          <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-bdm-night/80 p-4 backdrop-blur sm:inset-x-4 sm:bottom-4 sm:p-5">
            {city ? (
              <div key={city.name} className="animate-[heroIn_.5s_ease-out_both]">
                <div className="flex items-center gap-3.5">
                  <img src={logoOf(city)} alt={`Logo — ${city.label}`} className="h-12 w-12 flex-none rounded-xl bg-white object-contain p-1" />
                  <div className="min-w-0 flex-1 leading-snug">
                    <b className="block truncate font-display text-xl">{city.flag} {city.name} <span className="font-sans text-base font-semibold text-[#A9C2DA]">· {city.country}</span></b>
                    <span className="block truncate text-sm text-[#A9C2DA]">{city.label}</span>
                    <span className="block text-xs text-[#7FA3C4] tabular-nums">{coords(city)}</span>
                  </div>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <a href={mapsUrl(city)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-bdm-green px-4 py-2 text-sm font-bold whitespace-nowrap transition hover:bg-[#178233]">
                    Ouvrir dans Google Maps ↗
                  </a>
                  <button type="button" onClick={() => select(null)} className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold whitespace-nowrap transition hover:bg-white/10">
                    Vue d’ensemble
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#CFE0F0]">
                <b className="text-white">Cliquez sur une implantation</b> pour la localiser sur le globe.
              </p>
            )}
          </div>
          <p className="sr-only" aria-live="polite">{city ? `${city.name}, ${city.country} : ${city.label}` : ''}</p>
        </div>
      </div>

      {/* Liste */}
      <ul className="grid content-start gap-3 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 xl:grid-cols-2">
        {cities.map((c, i) => {
          const active = i === sel;
          return (
            <Reveal as="li" key={c.name} delay={(i % 4) * 60}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => select(active ? null : i)}
                className={`group flex h-full w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-20px_rgba(4,36,63,.5)] focus-visible:ring-4 focus-visible:ring-bdm-blue/25 focus-visible:outline-none ${
                  active ? 'border-bdm-blue bg-[#EEF5FB] ring-2 ring-bdm-blue/20' : c.status === 'projet' ? 'border-dashed border-bdm-gold bg-white' : 'border-line bg-white'
                }`}
              >
                <img src={logoOf(c)} alt="" className="h-12 w-12 flex-none rounded-xl border border-line bg-white object-contain p-1" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-[0.68rem] leading-snug font-bold uppercase tracking-[0.08em] text-muted">
                    <span className={`h-2 w-2 flex-none rounded-full ${statusDot[c.status]}`} />
                    {statusLabel[c.status]}
                  </span>
                  <span className="mt-1 block truncate font-display text-xl font-bold text-bdm-night">{c.name}</span>
                  <span className="block text-sm text-muted">{c.label}</span>
                  <span className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
                    <span className="whitespace-nowrap">{c.flag} {c.country}</span>
                    <span className={`ml-auto font-bold whitespace-nowrap transition ${active ? 'text-bdm-green' : 'text-bdm-blue group-hover:translate-x-0.5'}`}>
                      {active ? '● Localisée' : 'Localiser →'}
                    </span>
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
