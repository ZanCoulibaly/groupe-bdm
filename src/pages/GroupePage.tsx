import Stats from '../components/Stats';
import About from '../components/About';
import Engagement from '../components/Engagement';
import { MoreLink, PageHero, Reveal } from '../components/ui';

export default function GroupePage() {
  return (
    <>
      <PageHero
        eyebrow="Le Groupe"
        title="Un groupe bancaire au service de l’Afrique de l’Ouest"
        text="De la Banque de Développement du Mali, fondée en 1968, au réseau régional des Banques de l’Union : histoire, valeurs et engagements du Groupe BDM."
      />
      <Stats />
      <About page />
      <Engagement />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3 lg:px-8">
          {[
            { to: '/banques', title: 'Nos banques', text: 'La maison mère, les filiales et les succursales du Groupe.' },
            { to: '/ambitions', title: 'Nos ambitions', text: 'Le plan stratégique 2024 – 2027.' },
            { to: '/investisseurs', title: 'Investisseurs', text: 'Chiffres clés, gouvernance et documents financiers.' },
          ].map((c, i) => (
            <Reveal key={c.to} delay={i * 90} className="rounded-2xl border border-line p-7">
              <h3 className="mb-2 text-xl text-bdm-night">{c.title}</h3>
              <p className="mb-5 text-muted">{c.text}</p>
              <MoreLink to={c.to}>En savoir plus</MoreLink>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
