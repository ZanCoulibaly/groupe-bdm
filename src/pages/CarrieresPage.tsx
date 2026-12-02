import { Link } from 'react-router';
import { PageHero, Reveal, SectionHead } from '../components/ui';
import { careers } from '../data/content';

export default function CarrieresPage() {
  const apply = '/contact?objet=Carri%C3%A8res';
  return (
    <>
      <PageHero
        eyebrow="Carrières"
        title="Construisons ensemble la banque de demain"
        text="Rejoindre le Groupe BDM, c’est contribuer au développement de l’Afrique de l’Ouest au sein d’un groupe bancaire régional en pleine expansion."
      >
        <Link to={apply} className="mt-8 inline-flex rounded-full bg-bdm-green px-6 py-3.5 font-bold transition hover:bg-[#178233]">
          Candidature spontanée
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead eyebrow="Pourquoi nous rejoindre" title="Une carrière qui a du sens" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careers.reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 90} className="rounded-2xl bg-bdm-sand p-7">
                <span className="font-display text-4xl text-bdm-blue/25">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 mb-2 text-xl text-bdm-night">{r.title}</h3>
                <p className="text-[0.95rem] text-muted">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bdm-sand py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead eyebrow="Offres d’emploi" title="Nos postes ouverts" />
          {careers.offers.length ? (
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
              {careers.offers.map((o) => (
                <li key={o.title} className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
                  <div>
                    <b className="block text-bdm-night">{o.title}</b>
                    <span className="text-sm text-muted">{o.city} · {o.contract}</span>
                  </div>
                  <Link to={apply} className="font-bold text-bdm-blue">Postuler →</Link>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="rounded-2xl bg-white p-8">
              <p className="mb-5 text-muted">Aucune offre n’est publiée pour le moment. Vous pouvez nous adresser une candidature spontanée : elle sera étudiée par nos équipes RH.</p>
              <Link to={apply} className="inline-flex rounded-full bg-bdm-green px-6 py-3 font-bold text-white transition hover:bg-[#178233]">
                Envoyer ma candidature
              </Link>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
