import Banks from '../components/Banks';
import { PageHero } from '../components/ui';

export default function BanquesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos banques"
        title="Un groupe, un réseau, une même exigence"
        text="Chaque entité du Groupe BDM porte ses propres expertises locales tout en partageant les standards, la solidité et la vision de la maison mère."
      />
      <Banks page />
    </>
  );
}
