import { ambitions } from '../data/content';
import { Reveal, SectionHead } from './ui';

export default function Ambitions({ page = false }: { page?: boolean }) {
  return (
    <section id="ambitions" className={page ? 'py-20' : 'py-28'}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {!page && <SectionHead eyebrow="Nos ambitions" title="Cap 2027 : un champion bancaire de l’UEMOA" text="Le plan à moyen terme 2024 – 2027 fixe une trajectoire claire : grandir, se transformer et rester utile à l’économie réelle." more={{ to: '/ambitions', label: 'Notre plan 2024 – 2027' }} />}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ambitions.map((a, i) => (
            <Reveal key={a.title} delay={i * 90} className="relative overflow-hidden rounded-2xl bg-bdm-sand p-7">
              <span className="absolute top-2 right-4 font-display text-6xl leading-none text-bdm-blue/15">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="relative mt-1.5 mb-2.5 pr-12 text-xl text-bdm-night">{a.title}</h3>
              <p className="relative text-[0.95rem] text-muted">{a.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 grid items-center gap-10 rounded-3xl bg-gradient-to-br from-bdm-green to-[#127A2F] p-10 text-white md:grid-cols-[1fr_auto] md:p-14">
          <div>
            <blockquote className="font-display text-2xl leading-snug md:text-3xl">« Prendre toute notre part dans l’intégration des économies de l’espace UEMOA. »</blockquote>
            <cite className="mt-3.5 block text-sm not-italic text-[#D7F2DF]">— Vision du Groupe BDM</cite>
          </div>
          <div className="min-w-64">
            <b className="font-display text-6xl leading-none">6 / 8</b>
            <div className="mt-3.5 mb-2 h-2.5 overflow-hidden rounded-full bg-white/25">
              <div className="h-full w-3/4 origin-left animate-[grow_1.6s_ease-out_both] rounded-full bg-white" />
            </div>
            <small className="text-[#D7F2DF]">pays de l’UEMOA déjà couverts</small>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
