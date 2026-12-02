import Implantations from '../components/Implantations';
import CityExplorer from '../components/CityExplorer';
import { PageHero, SectionHead } from '../components/ui';

export default function ImplantationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Implantations"
        title="Au cœur de l’Afrique de l’Ouest"
        text="Un réseau qui relie le Sahel aux façades atlantiques, et l’Afrique à sa diaspora en Europe."
      />
      <Implantations page />
      <section id="ou-nous-trouver" className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead
            eyebrow="Nos villes"
            title="Où nous trouver"
            text="Choisissez une implantation : le globe vous emmène jusqu’à elle."
          />
          <CityExplorer />
        </div>
      </section>
    </>
  );
}
