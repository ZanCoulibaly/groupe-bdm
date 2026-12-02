import { Link } from 'react-router';
import Globe3D from './Globe3D';
import { Eyebrow } from './ui';

const legend = [
  { color: 'bg-white', label: 'Siège' },
  { color: 'bg-[#2C8BD6]', label: 'Filiales' },
  { color: 'bg-[#9EC7EB]', label: 'Succursales & bureaux' },
  { color: 'bg-bdm-gold', label: 'Projets' },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-bdm-abyss text-white">
      {/* Halo de fond */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_45%,#0C65A9_0%,#073F6B_30%,#04243F_58%,#021627_100%)]" />
      {/* Globe 3D */}
      <div className="absolute inset-0 -z-10">
        <Globe3D />
      </div>
      {/* Voile de lisibilité côté texte */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,22,39,.85)_0%,rgba(2,22,39,.45)_40%,transparent_65%)] max-lg:bg-[linear-gradient(180deg,transparent_0%,transparent_38%,rgba(2,22,39,.9)_62%)]" />

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pt-[48svh] pb-32 lg:justify-center lg:pt-32 lg:px-8 lg:pb-32">
        <div className="max-w-2xl animate-[heroIn_1.2s_ease-out_both]">
          <Eyebrow light>Groupe bancaire panafricain · UEMOA</Eyebrow>
          <h1 className="mt-5 mb-6 text-5xl leading-[1.04] md:text-6xl xl:text-7xl">
            La banque de l’<span className="text-bdm-mint">intégration</span> ouest-africaine
          </h1>
          <p className="mb-9 max-w-xl text-lg text-[#D4E3F1]">
            Leader historique du secteur bancaire malien, le Groupe BDM réunit la BDM-SA et le réseau des Banques de l’Union pour financer les entreprises, les particuliers et les grands projets de la sous-région.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link to="/banques" className="inline-flex items-center gap-2 rounded-full bg-bdm-green px-6 py-3.5 font-bold transition hover:bg-[#178233]">
              Découvrir nos banques →
            </Link>
            <Link to="/ambitions" className="inline-flex items-center rounded-full border-[1.5px] border-white/45 px-6 py-3.5 font-bold transition hover:bg-white/10">
              Nos ambitions 2027
            </Link>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#B5CBE0]">
            {legend.map((l) => (
              <li key={l.label} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${l.color}`} />
                {l.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a href="#chiffres" className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/60 lg:flex">
        Découvrir
        <span className="h-10 w-px animate-pulse bg-white/50" />
      </a>
    </section>
  );
}
