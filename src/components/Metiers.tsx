import { Link } from 'react-router';
import { metiers } from '../data/content';
import { Icon, Reveal, SectionHead } from './ui';

export default function Metiers({ page = false }: { page?: boolean }) {
  return (
    <section id="metiers" className={page ? 'py-20' : 'py-28'}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {!page && <SectionHead eyebrow="Nos métiers" title="Toute la banque, pour toute l’économie" text="Du compte du particulier au financement d’infrastructures, le Groupe BDM couvre l’ensemble des besoins financiers de ses clients." more={{ to: '/metiers', label: 'Toutes nos offres' }} />}
        <div className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {metiers.map((m, i) => (
            <Reveal key={m.title} delay={(i % 3) * 80} className="group relative border-r border-b border-line p-9 transition-colors duration-300 focus-within:bg-bdm-blue hover:bg-bdm-blue">
              <div className="mb-6 grid h-13 w-13 place-items-center rounded-2xl bg-[#E8F5EC] text-bdm-green transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                <Icon name={m.icon} className="h-6.5 w-6.5" />
              </div>
              <h3 className="mb-2.5 text-xl text-ink transition-colors group-focus-within:text-white group-hover:text-white">
                <Link to={m.href} className="outline-none after:absolute after:inset-0">{m.title}</Link>
              </h3>
              <p className="text-[0.95rem] text-muted transition-colors group-focus-within:text-[#D4E3F1] group-hover:text-[#D4E3F1]">{m.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-bdm-blue transition-all group-focus-within:text-bdm-mint group-hover:gap-3 group-hover:text-bdm-mint">Découvrir <span aria-hidden="true">→</span></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
