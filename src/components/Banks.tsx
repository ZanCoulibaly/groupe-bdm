import { banks, slug } from '../data/content';
import { Reveal, SectionHead } from './ui';
import { asset } from '../asset';

const tagStyle = {
  'Maison mère': 'bg-bdm-blue text-white',
  Filiale: 'bg-[#E8F5EC] text-bdm-green',
  Succursale: 'bg-[#E7F0F8] text-bdm-blue',
  Europe: 'bg-[#F3EEE4] text-bdm-night',
} as const;

export default function Banks({ page = false }: { page?: boolean }) {
  return (
    <section id="banques" className={`bg-bdm-sand ${page ? 'py-20' : 'py-28'}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {!page && <SectionHead eyebrow="Nos banques" title="Un groupe, un réseau, une même exigence" text="Chaque entité du Groupe BDM porte ses propres expertises locales tout en partageant les standards, la solidité et la vision de la maison mère." more={{ to: '/banques', label: 'Toutes nos banques' }} />}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {banks.map((b, i) => {
            const hq = b.type === 'Maison mère';
            return (
              <Reveal as="article" key={b.code} id={slug(b.code)} delay={(i % 3) * 90}
                className={`group flex scroll-mt-28 flex-col rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(4,36,63,.45)] ${hq ? 'bg-gradient-to-br from-bdm-deep to-bdm-blue text-white' : 'border border-line bg-white'}`}>
                <span className={`mb-5 self-start rounded-md px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.1em] ${tagStyle[b.type]}`}>{b.type}</span>
                <h3 className={`text-2xl ${hq ? 'text-white' : 'text-bdm-night'}`}>{b.code}</h3>
                <div className={`mb-4 text-sm ${hq ? 'text-[#CFE0F0]' : 'text-muted'}`}>{b.name} · {b.city}</div>
                <p className={`flex-1 text-[0.95rem] ${hq ? 'text-[#CFE0F0]' : 'text-muted'}`}>{b.text}</p>
                {b.address && <p className={`mt-4 text-sm font-semibold ${hq ? 'text-white/80' : 'text-ink'}`}>📍 {b.address}</p>}
                <div className={`mt-6 flex items-center justify-between border-t pt-4 text-sm font-bold ${hq ? 'border-white/20' : 'border-line'}`}>
                  <span>{b.flag} {b.country}</span>
                  {b.url ? (
                    <a href={b.url} target="_blank" rel="noopener noreferrer" className={hq ? 'text-bdm-mint' : 'text-bdm-blue'}>Visiter le site →</a>
                  ) : (
                    <span className={`font-semibold ${hq ? 'text-white/60' : 'text-muted'}`}>Site à venir</span>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-5 flex flex-col items-center gap-7 rounded-2xl border border-line bg-white p-7 text-center sm:flex-row sm:text-left">
          <img src={asset('/logo.png')} alt="Logo Banque de l'Union — Groupe BDM" className="h-24 w-auto" />
          <div>
            <h3 className="mb-1 text-xl text-bdm-night">Banque de l’Union : la marque régionale du Groupe</h3>
            <p className="text-muted">Le nom « Banque de l’Union » traduit l’ambition d’intégration du Groupe BDM dans l’espace UEMOA. Le Groupe dispose aussi de bureaux de représentation en France et en Espagne, au service de la diaspora.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
