import { Link } from 'react-router';
import { legalLinks, nav, usefulLinks } from '../data/content';
import { segments } from '../data/offers';
import { PageHero } from '../components/ui';

const groups = [
  { title: 'Le Groupe', links: [{ href: '/', label: 'Accueil' }, ...nav] },
  { title: 'Nos offres', links: [...segments.map((s) => ({ href: s.path, label: s.label })), { href: '/banque-digitale', label: 'Banque digitale' }, { href: '/conditions-de-banque', label: 'Conditions de banque' }] },
  { title: 'Services', links: usefulLinks.filter((l) => l.href !== '/banque-digitale') },
  { title: 'Informations', links: legalLinks.filter((l) => l.href !== '/plan-du-site') },
];

export default function PlanDuSitePage() {
  return (
    <>
      <PageHero eyebrow="Plan du site" title="Plan du site" />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="mb-4 text-xl text-bdm-night">{g.title}</h2>
              <ul className="space-y-2.5">
                {g.links.map((l) => <li key={l.href}><Link to={l.href} className="text-muted hover:text-bdm-blue">{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
