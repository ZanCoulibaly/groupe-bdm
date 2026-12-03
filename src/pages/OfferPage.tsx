import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { segments, type OfferCategory, type Segment } from '../data/offers';
import { Icon, PageHero, Reveal } from '../components/ui';

/** Vrai sur grand écran (≥ 1024 px, point de rupture lg de Tailwind). */
function useIsLarge() {
  const query = '(min-width: 1024px)';
  const [large, setLarge] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setLarge(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return large;
}

/** Bloc d'une rubrique : bandeau bleu, bouton vert pour replier/déplier, produits en tuiles. */
function CategoryBlock({ c, contactHref }: { c: OfferCategory; contactHref: string }) {
  const [open, setOpen] = useState(true);
  const panelId = `rubrique-${c.id}`;
  return (
    <Reveal id={c.id} className="scroll-mt-32">
      <h2 className="bg-bdm-blue px-6 py-5 text-center font-sans text-lg font-semibold uppercase tracking-[0.06em] text-white">{c.title}</h2>
      <div className="relative h-8 border-b border-line">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? 'Replier' : 'Déplier'} la rubrique ${c.title}`}
          className="absolute top-1 left-1/2 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-bdm-green text-white shadow ring-4 ring-white transition hover:bg-[#178233]"
        >
          <svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform duration-300 ${open ? '' : '-rotate-90'}`} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
      <div id={panelId} hidden={!open} className="pt-5">
        <ul className="grid gap-3 sm:grid-cols-2">
          {c.products.map((p) => (
            <li key={p}>
              <Link
                to={contactHref}
                title={`Demander des informations : ${p}`}
                className="group flex h-full min-h-[4.25rem] items-end justify-between gap-3 border border-line border-b-[3px] border-b-line bg-white px-5 pt-6 pb-3 text-[0.95rem] text-ink transition hover:border-b-bdm-green hover:text-bdm-blue"
              >
                <span>{p}</span>
                <span aria-hidden="true" className="text-bdm-green opacity-0 transition group-hover:opacity-100">→</span>
              </Link>
            </li>
          ))}
        </ul>
        {c.note && <p className="mt-3 rounded-lg bg-[#E7F0F8] px-4 py-3 text-sm text-bdm-night">{c.note}</p>}
      </div>
    </Reveal>
  );
}

/** Page d'offres d'une clientèle (Particuliers, Maliens résidant à l'étranger, Entreprises, Professionnels). */
export default function OfferPage({ segment }: { segment: Segment }) {
  const others = segments.filter((s) => s.slug !== segment.slug);
  const contactHref = `/contact?objet=${encodeURIComponent(segment.contactSubject)}`;
  const large = useIsLarge();
  // Deux colonnes sur grand écran, comme sur le site officiel ; une seule, dans l'ordre du menu, sur mobile.
  const columns = large ? [1, 2].map((col) => segment.categories.filter((c) => c.col === col)) : [segment.categories];

  return (
    <>
      <PageHero eyebrow={segment.label} title={segment.title} text={segment.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={contactHref} className="rounded-full bg-bdm-green px-6 py-3 font-bold transition hover:bg-[#178233]">Être contacté par un conseiller</Link>
          <Link to="/agences" className="rounded-full border-[1.5px] border-white/45 px-6 py-3 font-bold transition hover:bg-white/10">Trouver une agence</Link>
        </div>
      </PageHero>

      {segment.banner && (
        <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-8">
          <Link to={segment.banner.href} className="group relative isolate flex min-h-40 items-center overflow-hidden rounded-2xl bg-[#0B9BE0] text-white">
            <span aria-hidden="true" className="absolute inset-y-0 left-[36%] -z-10 hidden sm:block w-[14%] bg-bdm-green [clip-path:polygon(0_0,50%_0,100%_50%,50%_100%,0_100%,50%_50%)]" />
            <span aria-hidden="true" className="absolute inset-y-0 left-[44%] -z-10 hidden sm:block w-[14%] bg-bdm-blue [clip-path:polygon(0_0,50%_0,100%_50%,50%_100%,0_100%,50%_50%)]" />
            <span aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 hidden w-[45%] sm:block bg-white [clip-path:polygon(0_0,82%_0,100%_50%,82%_100%,0_100%)]" />
            <span className="hidden w-[38%] items-center justify-center sm:flex">
              <Icon name="shield" className="h-20 w-20 text-bdm-blue" />
            </span>
            <span className="ml-auto px-8 py-8 text-right">
              <span className="block text-2xl font-bold uppercase md:text-3xl">{segment.banner.title}</span>
              <span className="mt-1 block text-lg md:text-xl">{segment.banner.tagline}</span>
              <span className="mt-3 inline-flex text-sm font-bold underline-offset-4 group-hover:underline">Découvrir →</span>
            </span>
          </Link>
        </div>
      )}

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[16rem_1fr] lg:gap-14 lg:px-8">
          <nav aria-label={`Rubriques ${segment.label}`} className="self-start overflow-hidden rounded-xl border border-line bg-white shadow-[0_10px_30px_-22px_rgba(4,36,63,.5)] lg:sticky lg:top-28">
            <p className="flex items-center justify-between bg-bdm-green px-4 py-2.5 text-sm font-bold uppercase tracking-[0.04em] text-white">
              {segment.label}
              <Icon name={segment.icon} className="h-4 w-4" />
            </p>
            <ul className="px-2 py-1">
              {segment.categories.map((c) => (
                <li key={c.id} className="border-b border-line last:border-0">
                  <a href={`#${c.id}`} className="flex items-center gap-2 px-2 py-3.5 text-[0.95rem] text-ink transition hover:text-bdm-blue">
                    <span aria-hidden="true" className="text-muted">›</span>
                    {c.menu ?? c.title}
                  </a>
                </li>
              ))}
              {segment.sideLinks?.map((l) => (
                <li key={l.href} className="border-b border-line last:border-0">
                  <Link to={l.href} className="flex items-center gap-2 px-2 py-3.5 text-[0.95rem] text-ink transition hover:text-bdm-blue">
                    <span aria-hidden="true" className="text-muted">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <div className="grid gap-9 lg:grid-cols-2">
              {columns.map((cats, i) => (
                <div key={i} className="space-y-10">
                  {cats.map((c) => <CategoryBlock key={c.id} c={c} contactHref={contactHref} />)}
                </div>
              ))}
            </div>

            <div className="mt-14">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-muted">Nos partenaires</p>
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {segment.partners.map((p) => (
                  <li key={p} className="grid h-16 place-items-center rounded-xl border border-line bg-bdm-sand px-3 text-center text-sm font-extrabold text-bdm-night">{p}</li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-sm text-muted">
              Cliquez sur un produit pour être recontacté. Les conditions, tarifs et pièces à fournir sont communiqués en agence. Voir aussi les{' '}
              <Link to="/conditions-de-banque" className="font-semibold text-bdm-blue underline underline-offset-4">conditions de banque</Link>.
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
