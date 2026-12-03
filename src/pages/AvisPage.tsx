import { Link } from 'react-router';
import { PageHero, Reveal } from '../components/ui';

// Avis et appels d'offres : ajoutez ici les avis publiés par la BDM-SA (titre, date, lien vers le PDF).
const notices: { title: string; date: string; url: string }[] = [];

export default function AvisPage() {
  return (
    <>
      <PageHero eyebrow="Avis & appels d’offres" title="Avis, appels d’offres et communiqués" text="Avis GIM-UEMOA, appels d’offres et avis au public publiés par la BDM-SA." />
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          {notices.length === 0 ? (
            <Reveal className="rounded-2xl bg-bdm-sand p-10 text-center">
              <h2 className="mb-2 text-2xl text-bdm-night">Aucun avis pour le moment</h2>
              <p className="mb-6 text-muted">Les prochains avis et appels d’offres seront publiés sur cette page.</p>
              <Link to="/actualites" className="font-bold text-bdm-blue">Voir les actualités →</Link>
            </Reveal>
          ) : (
            <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
              {notices.map((n) => (
                <li key={n.url} className="flex flex-wrap items-center justify-between gap-3 p-6">
                  <div>
                    <time className="text-xs font-semibold text-muted">{n.date}</time>
                    <h2 className="font-sans text-lg font-bold text-bdm-night">{n.title}</h2>
                  </div>
                  <a href={n.url} target="_blank" rel="noopener noreferrer" className="font-bold text-bdm-blue">Télécharger →</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
