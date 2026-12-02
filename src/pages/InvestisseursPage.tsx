import { Link } from 'react-router';
import Stats from '../components/Stats';
import { PageHero, Reveal, SectionHead } from '../components/ui';
import { investors } from '../data/content';

export default function InvestisseursPage() {
  return (
    <>
      <PageHero
        eyebrow="Investisseurs"
        title="Une trajectoire de croissance solide"
        text="Chiffres clés, gouvernance et informations financières du Groupe BDM."
      />
      <Stats />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead eyebrow="Informations clés" title="Le Groupe en bref" />
          <div className="grid gap-5 md:grid-cols-3">
            {investors.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 90} className="rounded-2xl bg-bdm-sand p-7">
                <h3 className="mb-2 text-xl text-bdm-night">{h.title}</h3>
                <p className="text-muted">{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bdm-sand py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead eyebrow="Documentation" title="Publications financières" />
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {investors.documents.map((d) => (
              <li key={d.title} className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
                <div>
                  <b className="block text-bdm-night">{d.title}</b>
                  <span className="text-sm text-muted">{d.year}</span>
                </div>
                {d.url ? (
                  <a href={d.url} className="font-bold text-bdm-blue">Télécharger →</a>
                ) : (
                  <span className="text-sm font-semibold text-muted">Bientôt disponible</span>
                )}
              </li>
            ))}
          </ul>
          <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-bdm-blue p-8 text-white md:flex-row md:items-center">
            <div>
              <h2 className="mb-1 text-2xl">Relations investisseurs</h2>
              <p className="text-[#CFE0F0]">Pour toute question sur le Groupe, son capital ou ses résultats.</p>
            </div>
            <Link to="/contact?objet=Investisseurs" className="flex-none rounded-full bg-bdm-green px-6 py-3 font-bold transition hover:bg-[#178233]">
              Nous écrire
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
