import { Link } from 'react-router';
import { segments } from '../data/offers';
import { Icon, PageHero, Reveal } from '../components/ui';

export default function MetiersPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos offres"
        title="Toute la banque, pour toute l’économie"
        text="Particuliers, Maliens de l’extérieur, professionnels, entreprises et institutionnels : découvrez les solutions de la BDM-SA."
      />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-2 lg:px-8">
          {segments.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 90} className="group relative flex flex-col rounded-2xl border border-line bg-white p-8 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(4,36,63,.45)]">
              <span className="mb-5 grid h-13 w-13 place-items-center rounded-2xl bg-[#E8F5EC] text-bdm-green"><Icon name={s.icon} className="h-6.5 w-6.5" /></span>
              <h2 className="mb-2 text-2xl text-bdm-night">
                <Link to={s.path} className="after:absolute after:inset-0">{s.label}</Link>
              </h2>
              <p className="mb-5 text-muted">{s.intro}</p>
              <ul className="mt-auto flex flex-wrap gap-2">
                {s.categories.map((c) => <li key={c.id} className="rounded-full bg-bdm-sand px-3 py-1 text-xs font-bold text-bdm-night">{c.title}</li>)}
              </ul>
              <span className="mt-6 font-bold text-bdm-blue transition-all group-hover:translate-x-1">Voir les offres →</span>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-bdm-sand py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3 lg:px-8">
          {[
            { to: '/banque-digitale', title: 'Banque digitale', text: 'BDMNET, Cauris-Web, mCAURIS, SMS Banking.' },
            { to: '/conditions-de-banque', title: 'Conditions de banque', text: 'Pièces à fournir pour ouvrir un compte et formules de crédit.' },
            { to: '/agences', title: 'Nos agences', text: 'Trouvez l’agence BDM-SA la plus proche de chez vous.' },
          ].map((c, i) => (
            <Reveal key={c.to} delay={i * 90} className="group relative rounded-2xl bg-white p-7">
              <h2 className="mb-2 text-xl text-bdm-night"><Link to={c.to} className="after:absolute after:inset-0">{c.title}</Link></h2>
              <p className="text-muted">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
