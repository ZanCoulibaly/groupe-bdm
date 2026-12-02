import { Link } from 'react-router';
import { PageHero } from '../components/ui';

export default function NotFoundPage() {
  return (
    <PageHero eyebrow="Page introuvable" title="Cette page n’existe pas" text="Le lien est peut-être erroné, ou la page a été déplacée.">
      <Link to="/" className="mt-8 inline-flex rounded-full bg-bdm-green px-6 py-3.5 font-bold transition hover:bg-[#178233]">
        Retour à l’accueil
      </Link>
    </PageHero>
  );
}
