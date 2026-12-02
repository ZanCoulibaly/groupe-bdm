import { Link } from 'react-router';
import News from '../components/News';
import { PageHero, Reveal } from '../components/ui';

export default function ActualitesPage() {
  return (
    <>
      <PageHero eyebrow="Actualités" title="La vie du Groupe" text="Stratégie, ouvertures d’agences, partenariats : les dernières nouvelles du Groupe BDM et de ses banques." />
      <News page />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-bdm-sand p-8 md:flex-row md:items-center">
            <div>
              <h2 className="mb-1 text-2xl text-bdm-night">Espace presse</h2>
              <p className="text-muted">Journalistes : pour une demande d’interview ou d’information, contactez notre service communication.</p>
            </div>
            <Link to="/contact?objet=Presse" className="flex-none rounded-full bg-bdm-green px-6 py-3 font-bold text-white transition hover:bg-[#178233]">
              Contact presse
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
