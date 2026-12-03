import Stats from '../components/Stats';
import About from '../components/About';
import Engagement from '../components/Engagement';
import { MoreLink, PageHero, Reveal, SectionHead } from '../components/ui';
import { rse } from '../data/content';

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
      <section id="rse" className="scroll-mt-24 bg-bdm-sand py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead eyebrow="Responsabilité sociétale" title="Une banque engagée pour un développement durable" text={rse.text} />
          <Reveal className="flex flex-wrap gap-3">
            <a href={rse.policy} target="_blank" rel="noopener noreferrer" className="rounded-full bg-bdm-green px-6 py-3 font-bold text-white transition hover:bg-[#178233]">Lire la politique RSE (PDF)</a>
            <a href={rse.annex} target="_blank" rel="noopener noreferrer" className="rounded-full border-[1.5px] border-bdm-blue px-6 py-3 font-bold text-bdm-blue transition hover:bg-white">Notes explicatives des enjeux (PDF)</a>
          </Reveal>
        </div>
      </section>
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
