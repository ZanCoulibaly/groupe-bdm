import { timeline, values } from '../data/content';
import { Eyebrow, MoreLink, Reveal } from './ui';

export default function About({ page = false }: { page?: boolean }) {
  return (
    <section id="groupe" className="py-28">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <Eyebrow>Le Groupe</Eyebrow>
          <h2 className="mt-3.5 mb-6 text-4xl leading-[1.1] text-bdm-night md:text-5xl">Plus d’un demi-siècle au service du développement</h2>
          <p className="mb-4 text-lg text-muted">
            Née comme banque de développement, la BDM est devenue l’une des toutes premières banques commerciales du Mali, puis un groupe bancaire régional, acteur majeur de l’intégration financière de l’UEMOA.
          </p>
          <p className="text-lg text-muted">
            Autour de la maison mère BDM-SA, le Groupe a déployé la marque <b className="text-ink">Banque de l’Union (BDU)</b> dans plusieurs pays, ainsi que des succursales et des bureaux de représentation qui maintiennent un lien fort avec la diaspora.
          </p>
          <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl bg-bdm-sand p-5">
                <b className="mb-1 block text-bdm-blue">{v.title}</b>
                <span className="text-sm text-muted">{v.text}</span>
              </div>
            ))}
          </div>
          {!page && <div className="mt-8"><MoreLink to="/groupe">Découvrir le Groupe</MoreLink></div>}
        </Reveal>

        <ol className="relative pl-9 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-0.5 before:bg-gradient-to-b before:from-bdm-blue before:to-bdm-green">
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.year} delay={i * 90} className="relative pb-7 last:pb-0">
              <span className={`absolute top-1.5 -left-[33px] h-4 w-4 rounded-full border-[3px] ${i === timeline.length - 1 ? 'border-bdm-green bg-bdm-green' : 'border-bdm-blue bg-white'}`} />
              <div className="font-display text-lg font-bold text-bdm-green">{t.year}</div>
              <p className="text-muted">
                <b className="text-ink">{t.title}</b> {t.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
