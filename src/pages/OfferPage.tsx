import { Link } from 'react-router';
import { segments, type Segment } from '../data/offers';
import { Icon, PageHero, Reveal } from '../components/ui';

/** Page d'offres d'une clientèle (Particuliers, Maliens de l'extérieur, Entreprises, Professionnels). */
export default function OfferPage({ segment }: { segment: Segment }) {
  const others = segments.filter((s) => s.slug !== segment.slug);
  const contactHref = `/contact?objet=${encodeURIComponent(segment.contactSubject)}`;
  return (
    <>
      <PageHero eyebrow={segment.label} title={segment.title} text={segment.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={contactHref} className="rounded-full bg-bdm-green px-6 py-3 font-bold transition hover:bg-[#178233]">Être contacté par un conseiller</Link>
          <Link to="/agences" className="rounded-full border-[1.5px] border-white/45 px-6 py-3 font-bold transition hover:bg-white/10">Trouver une agence</Link>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[15rem_1fr] lg:px-8">
          <nav aria-label="Rubriques" className="self-start lg:sticky lg:top-28">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">Rubriques</p>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {segment.categories.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink transition hover:bg-bdm-sand hover:text-bdm-blue">{c.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6">
            {segment.categories.map((c, i) => (
              <Reveal key={c.id} id={c.id} delay={(i % 2) * 60} className="scroll-mt-28 rounded-2xl border border-line bg-white p-7 md:p-8">
                <div className="mb-5 flex items-center gap-4">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-[#E8F5EC] text-bdm-green">
                    <Icon name={segment.icon} className="h-5 w-5" />
                  </span>
                  <h2 className="text-2xl text-bdm-night">{c.title}</h2>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {c.products.map((p) => (
                    <li key={p} className="rounded-full border border-line bg-bdm-sand px-4 py-2 text-sm font-semibold text-ink">{p}</li>
                  ))}
                </ul>
                {c.note && <p className="mt-5 rounded-xl bg-[#E7F0F8] px-4 py-3 text-sm text-bdm-night">{c.note}</p>}
              </Reveal>
            ))}
            <p className="text-sm text-muted">
              Les conditions, tarifs et pièces à fournir sont communiqués en agence. Voir aussi les <Link to="/conditions-de-banque" className="font-semibold text-bdm-blue underline underline-offset-4">conditions de banque</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-bdm-sand py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="mb-8 text-3xl text-bdm-night">Nos autres offres</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 80} className="group relative rounded-2xl bg-white p-7 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(4,36,63,.4)]">
                <Icon name={s.icon} className="mb-4 h-7 w-7 text-bdm-green" />
                <h3 className="mb-2 text-xl text-bdm-night">
                  <Link to={s.path} className="after:absolute after:inset-0">{s.label}</Link>
                </h3>
                <p className="text-sm text-muted">{s.intro}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
