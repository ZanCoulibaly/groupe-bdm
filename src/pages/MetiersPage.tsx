import { Link } from 'react-router';
import Metiers from '../components/Metiers';
import { PageHero, Reveal } from '../components/ui';

const ctas = [
  { objet: 'Particuliers', title: 'Vous êtes un particulier ?', text: 'Ouvrir un compte, épargner, financer un projet : parlons-en.' },
  { objet: 'Entreprises & PME', title: 'Vous êtes une entreprise ?', text: 'Nos chargés d’affaires accompagnent vos projets d’investissement et votre activité.' },
];

export default function MetiersPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos métiers"
        title="Toute la banque, pour toute l’économie"
        text="Du compte du particulier au financement d’infrastructures, le Groupe BDM couvre l’ensemble des besoins financiers de ses clients."
      />
      <Metiers page />
      <section className="bg-bdm-sand py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-2 lg:px-8">
          {ctas.map((c, i) => (
            <Reveal key={c.objet} delay={i * 90} className="flex flex-col items-start rounded-2xl bg-white p-8">
              <h2 className="mb-2 text-2xl text-bdm-night">{c.title}</h2>
              <p className="mb-6 text-muted">{c.text}</p>
              <Link to={`/contact?objet=${encodeURIComponent(c.objet)}`} className="rounded-full bg-bdm-green px-6 py-3 font-bold text-white transition hover:bg-[#178233]">
                Nous contacter
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
