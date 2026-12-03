import { countries } from '../data/content';
import { Reveal, SectionHead } from './ui';

const pill = {
  hq: ['Siège', 'bg-bdm-green text-white'],
  filiale: ['Filiale', 'bg-[#2C8BD6] text-white'],
  succursale: ['Succursales', 'bg-white/15 text-white'],
  representation: ['Diaspora', 'bg-white/15 text-white'],
  projet: ['En projet', 'border border-dashed border-bdm-gold text-bdm-gold'],
} as const;

// Carte schématique : positions relatives des villes (projection simple).
const pts = [
  { n: 'Bamako', x: 250, y: 150, s: 'hq' },
  { n: 'Dakar', x: 70, y: 120, s: 'succ' },
  { n: 'Bissau', x: 62, y: 172, s: 'fil' },
  { n: 'Ouagadougou', x: 330, y: 158, s: 'fil' },
  { n: 'Abidjan', x: 290, y: 300, s: 'fil' },
  { n: 'Lomé', x: 375, y: 288, s: 'succ' },
  { n: 'Niamey', x: 395, y: 120, s: 'proj' },
  { n: 'Cotonou', x: 410, y: 282, s: 'proj' },
] as const;

export default function Implantations({ page = false }: { page?: boolean }) {
  return (
    <section id="implantations" className={`relative overflow-hidden bg-bdm-night text-white ${page ? 'py-20' : 'py-28'}`}>
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 stripes opacity-40 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {!page && <SectionHead light eyebrow="Implantations" title="Au cœur de l’Afrique de l’Ouest" text="Un réseau qui relie le Sahel aux façades atlantiques, et l’Afrique à sa diaspora en Europe." more={{ to: '/implantations', label: 'Voir nos implantations' }} />}
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal>
            <svg viewBox="0 0 480 360" className="h-auto w-full" role="img" aria-label="Carte schématique des implantations du Groupe BDM">
              <g stroke="rgba(255,255,255,.07)">
                {[60, 140, 220, 300].map((y) => <line key={y} x1="0" x2="480" y1={y} y2={y} />)}
                {[80, 180, 280, 380].map((x) => <line key={x} y1="0" y2="360" x1={x} x2={x} />)}
              </g>
              {pts.filter((p) => p.s !== 'hq').map((p, i) => (
                <path key={p.n} d={`M250 150 Q ${(250 + p.x) / 2} ${Math.min(150, p.y) - 60} ${p.x} ${p.y}`} fill="none"
                  stroke={p.s === 'proj' ? 'rgba(245,196,81,.6)' : 'rgba(124,224,154,.6)'} strokeWidth="1.6" strokeDasharray="5 6"
                  className="animate-[dash_2.4s_linear_infinite]" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
              <circle cx="250" cy="150" r="30" fill="rgba(124,224,154,.15)" className="origin-[250px_150px] animate-[ping-slow_2.4s_ease-out_infinite]" />
              {pts.map((p) => (
                <g key={p.n} fontFamily="Montserrat" fontSize="13" fontWeight="700">
                  {p.s === 'proj' ? (
                    <circle cx={p.x} cy={p.y} r="7" fill="none" stroke="#F5C451" strokeWidth="2" strokeDasharray="3 2" />
                  ) : (
                    <circle cx={p.x} cy={p.y} r={p.s === 'hq' ? 10 : 7} fill={p.s === 'hq' ? '#1E9B3F' : p.s === 'fil' ? '#2C8BD6' : '#9DB6CF'} stroke={p.s === 'hq' ? '#fff' : 'none'} strokeWidth="3" />
                  )}
                  <text x={p.x + 14} y={p.y + 4} fill={p.s === 'proj' ? '#F5C451' : '#fff'}>{p.n}</text>
                </g>
              ))}
            </svg>
          </Reveal>
          <ul className="flex flex-col gap-2.5">
            {countries.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 60} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-5 py-4">
                <div>
                  <b>{c.name}</b>
                  <small className="block text-[#9DB6CF]">{c.detail}</small>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.06em] ${pill[c.status][1]}`}>{pill[c.status][0]}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
