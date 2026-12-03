import { useState } from 'react';
import { cities, countries } from '../data/content';
import { MAP_H, MAP_W, mapCountries, projectLonLat } from '../data/westAfricaMap';
import { Reveal, SectionHead } from './ui';

type Status = (typeof countries)[number]['status'];

const pill: Record<Status, readonly [string, string]> = {
  hq: ['Siège', 'bg-bdm-green text-white'],
  filiale: ['Filiale', 'bg-[#2C8BD6] text-white'],
  succursale: ['Succursales', 'bg-[#9EC7EB] text-bdm-night'],
  representation: ['Diaspora', 'bg-white/15 text-white'],
  projet: ['En projet', 'border border-dashed border-bdm-gold text-bdm-gold'],
};

// Remplissage des pays du Groupe sur la carte.
const fill: Record<Status, { fill: string; on: string; stroke: string }> = {
  hq: { fill: 'rgba(30,155,63,.55)', on: 'rgba(30,155,63,.85)', stroke: '#7CE09A' },
  filiale: { fill: 'rgba(44,139,214,.5)', on: 'rgba(44,139,214,.85)', stroke: '#8CC4F0' },
  succursale: { fill: 'rgba(158,199,235,.35)', on: 'rgba(158,199,235,.65)', stroke: '#CFE3F5' },
  representation: { fill: 'transparent', on: 'transparent', stroke: 'transparent' },
  projet: { fill: 'url(#bdm-hatch)', on: 'rgba(245,196,81,.35)', stroke: '#F5C451' },
};

const cityColor = { hq: '#1E9B3F', filiale: '#2C8BD6', succursale: '#9EC7EB', representation: '#9EC7EB', projet: '#F5C451' } as const;

// Pays du Groupe → index de la ligne correspondante dans la liste.
const groupOf = new Map<string, number>();
countries.forEach((c, i) => c.iso.forEach((iso) => groupOf.set(iso, i)));

// Position des étiquettes de villes (décalage en unités de carte) pour éviter les chevauchements.
const labelPos: Record<string, { dx: number; dy: number; anchor?: 'start' | 'middle' | 'end' }> = {
  Bamako: { dx: -16, dy: -16, anchor: 'end' },
  Dakar: { dx: 16, dy: -8 },
  Bissau: { dx: 16, dy: 8 },
  Ouagadougou: { dx: 16, dy: -10 },
  Abidjan: { dx: 0, dy: 34, anchor: 'middle' },
  Lomé: { dx: -12, dy: 32, anchor: 'end' },
  Cotonou: { dx: 16, dy: 14 },
  Niamey: { dx: 16, dy: -18 },
};

// Noms de pays affichés sur la carte (position en unités de carte).
const countryLabels: { text: string; x: number; y: number; group?: boolean }[] = [
  { text: 'MALI', x: 430, y: 225, group: true },
  { text: 'NIGER', x: 790, y: 225, group: true },
  { text: 'BURKINA FASO', x: 474, y: 338, group: true },
  { text: 'CÔTE D’IVOIRE', x: 372, y: 505, group: true },
  { text: 'SÉNÉGAL', x: 168, y: 286, group: true },
  { text: 'MAURITANIE', x: 225, y: 160 },
  { text: 'ALGÉRIE', x: 600, y: 45 },
  { text: 'GUINÉE', x: 210, y: 448 },
  { text: 'GHANA', x: 498, y: 530 },
  { text: 'NIGERIA', x: 770, y: 470 },
  { text: 'LIBERIA', x: 262, y: 568 },
];

const mapCities = cities
  .filter((c) => c.status !== 'representation')
  .map((c) => {
    const [x, y] = projectLonLat(c.lon, c.lat);
    return { ...c, x, y };
  });
const hq = mapCities.find((c) => c.status === 'hq')!;

// Longueur de 500 km sur la carte (1° de latitude ≈ 111,32 km).
const KM500 = projectLonLat(0, 0)[1] - projectLonLat(0, 500 / 111.32)[1];

/** Arc courbé de Bamako vers une ville. */
function arc(x: number, y: number) {
  const mx = (hq.x + x) / 2;
  const my = (hq.y + y) / 2;
  const dist = Math.hypot(x - hq.x, y - hq.y);
  return `M${hq.x} ${hq.y} Q ${mx} ${my - dist * 0.35} ${x} ${y}`;
}

export default function Implantations({ page = false }: { page?: boolean }) {
  // Ligne de la liste (et pays de la carte) mise en avant au survol.
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="implantations" className={`relative overflow-hidden bg-bdm-night text-white ${page ? 'py-20' : 'py-28'}`}>
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 stripes opacity-40 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {!page && <SectionHead light eyebrow="Implantations" title="Au cœur de l’Afrique de l’Ouest" text="Un réseau qui relie le Sahel aux façades atlantiques, et l’Afrique à sa diaspora en Europe." more={{ to: '/implantations', label: 'Voir nos implantations' }} />}
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]">
          <Reveal className="overflow-hidden rounded-3xl border border-white/10 bg-[#062A47]">
            <svg
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              className="block h-auto w-full"
              role="img"
              aria-label="Carte de l’Afrique de l’Ouest : implantations du Groupe BDM au Mali, en Côte d’Ivoire, au Burkina Faso, en Guinée-Bissau, au Sénégal et au Togo ; projets au Niger et au Bénin."
              onMouseLeave={() => setActive(null)}
            >
              <defs>
                <pattern id="bdm-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="10" height="10" fill="rgba(245,196,81,.12)" />
                  <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(245,196,81,.55)" strokeWidth="3" />
                </pattern>
                <radialGradient id="bdm-sea" cx="40%" cy="55%" r="75%">
                  <stop offset="0" stopColor="#0B4673" />
                  <stop offset="1" stopColor="#04243F" />
                </radialGradient>
              </defs>

              {/* Océan + quadrillage (tous les 5°) */}
              <rect width={MAP_W} height={MAP_H} fill="url(#bdm-sea)" />
              <g stroke="rgba(255,255,255,.05)" strokeWidth="1">
                {[-15, -10, -5, 0, 5, 10, 15].map((lon) => {
                  const [x] = projectLonLat(lon, 0);
                  return <line key={lon} x1={x} x2={x} y1={0} y2={MAP_H} />;
                })}
                {[5, 10, 15, 20, 25].map((lat) => {
                  const [, y] = projectLonLat(0, lat);
                  return <line key={lat} y1={y} y2={y} x1={0} x2={MAP_W} />;
                })}
              </g>

              {/* Pays */}
              <g strokeLinejoin="round">
                {mapCountries.map((c) => {
                  const g = groupOf.get(c.iso);
                  if (g === undefined) {
                    return <path key={c.iso} d={c.d} fill="#0F3A5F" stroke="rgba(255,255,255,.14)" strokeWidth="1" />;
                  }
                  const st = countries[g].status;
                  const on = active === g;
                  return (
                    <path
                      key={c.iso}
                      d={c.d}
                      fill={on ? fill[st].on : fill[st].fill}
                      stroke={on ? '#fff' : fill[st].stroke}
                      strokeWidth={on ? 2.5 : 1.4}
                      strokeDasharray={st === 'projet' && !on ? '6 4' : undefined}
                      className="cursor-pointer transition-[fill,stroke] duration-300"
                      onMouseEnter={() => setActive(g)}
                    >
                      <title>{c.name} — {countries[g].detail}</title>
                    </path>
                  );
                })}
              </g>

              {/* Noms des pays */}
              <g className="pointer-events-none" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="700" letterSpacing="3">
                {countryLabels.map((l) => (
                  <text key={l.text} x={l.x} y={l.y} fontSize={l.group ? 17 : 14} fill={l.group ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.28)'}>
                    {l.text}
                  </text>
                ))}
              </g>

              {/* Liaison vers les bureaux d'Europe (hors carte, au nord) */}
              <g className="pointer-events-none">
                <path d={`M${hq.x} ${hq.y} Q ${hq.x - 40} ${hq.y - 200} ${hq.x + 10} 18`} fill="none" stroke="rgba(158,199,235,.55)" strokeWidth="2" strokeDasharray="5 7" className="animate-[dash_2.4s_linear_infinite]" />
                <g transform={`translate(${hq.x + 22} 26)`}>
                  <rect x="0" y="-17" width="214" height="30" rx="15" fill="rgba(4,36,63,.85)" stroke="rgba(158,199,235,.4)" />
                  <text x="16" y="4" fontSize="14" fontWeight="700" fill="#CFE3F5" fontFamily="Montserrat, sans-serif">↑ Paris · Almería (diaspora)</text>
                </g>
              </g>

              {/* Arcs depuis Bamako */}
              <g className="pointer-events-none" fill="none" strokeWidth="2.2" strokeDasharray="6 7">
                {mapCities.filter((c) => c.status !== 'hq').map((c, i) => (
                  <path key={c.name} d={arc(c.x, c.y)} stroke={c.status === 'projet' ? 'rgba(245,196,81,.8)' : 'rgba(124,224,154,.75)'} className="animate-[dash_2.4s_linear_infinite]" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </g>

              {/* Villes */}
              <circle cx={hq.x} cy={hq.y} r="34" fill="rgba(124,224,154,.18)" className="pointer-events-none animate-[ping-slow_2.4s_ease-out_infinite]" style={{ transformOrigin: `${hq.x}px ${hq.y}px` }} />
              <g className="pointer-events-none" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="20">
                {mapCities.map((c) => {
                  const lp = labelPos[c.name] ?? { dx: 14, dy: 6 };
                  const big = c.status === 'hq';
                  return (
                    <g key={c.name}>
                      {c.status === 'projet' ? (
                        <circle cx={c.x} cy={c.y} r="8" fill="#062A47" stroke="#F5C451" strokeWidth="3" strokeDasharray="4 3" />
                      ) : (
                        <circle cx={c.x} cy={c.y} r={big ? 11 : 8} fill={cityColor[c.status]} stroke="#fff" strokeWidth={big ? 4 : 2.5} />
                      )}
                      <text
                        x={c.x + lp.dx}
                        y={c.y + lp.dy}
                        textAnchor={lp.anchor ?? 'start'}
                        fill={c.status === 'projet' ? '#F5C451' : '#fff'}
                        stroke="#04243F"
                        strokeWidth="5"
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        {c.name}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Échelle approximative */}
              <g transform={`translate(${MAP_W - KM500 - 36} ${MAP_H - 26})`} fontFamily="Montserrat, sans-serif" fontSize="12" fill="rgba(255,255,255,.55)">
                <line x1="0" x2={KM500} y1="0" y2="0" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
                <line x1="0" x2="0" y1="-5" y2="5" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
                <line x1={KM500} x2={KM500} y1="-5" y2="5" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
                <text x={KM500 / 2} y="-9" textAnchor="middle">500 km</text>
              </g>
            </svg>
          </Reveal>

          <ul className="flex flex-col gap-2.5" onMouseLeave={() => setActive(null)}>
            {countries.map((c, i) => (
              <Reveal
                as="li"
                key={c.name}
                delay={i * 60}
                className={`rounded-xl border transition-colors duration-300 ${active === i ? 'border-white/40 bg-white/12' : 'border-white/10 bg-white/5'}`}
              >
                <div className="flex items-center justify-between gap-3 px-5 py-4" onMouseEnter={() => setActive(c.iso.length ? i : null)}>
                  <div className="min-w-0">
                    <b>{c.name}</b>
                    <small className="block text-[#9DB6CF]">{c.detail}</small>
                  </div>
                  <span className={`flex-none rounded-full px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.06em] ${pill[c.status][1]}`}>{pill[c.status][0]}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
