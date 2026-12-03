import { Link } from 'react-router';
import { bankConditions } from '../data/offers';
import { PageHero, Reveal } from '../components/ui';

export default function ConditionsBanquePage() {
  return (
    <>
      <PageHero eyebrow="Conditions de banque" title="Ouvrir un compte à la BDM-SA" text="Types de comptes, pièces à fournir et formules de crédit.">
        <a href={bankConditions.pdf} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-bdm-green px-6 py-3 font-bold transition hover:bg-[#178233]">
          Télécharger nos offres bancaires (PDF)
        </a>
      </PageHero>
      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-6 lg:px-8">
          {bankConditions.accounts.map((a) => (
            <Reveal key={a.title} className="rounded-2xl border border-line bg-white p-7 md:p-8">
              <h2 className="mb-5 text-2xl text-bdm-night">{a.title}</h2>
              <div className={`grid gap-5 ${a.groups.length > 1 ? 'md:grid-cols-3' : ''}`}>
                {a.groups.map((g) => (
                  <div key={g.who} className="rounded-xl bg-bdm-sand p-5">
                    <h3 className="mb-3 font-sans text-base font-bold text-bdm-blue">{g.who}</h3>
                    <ul className="space-y-2 text-sm text-ink">
                      {g.items.map((it) => <li key={it} className="flex gap-2"><span className="text-bdm-green" aria-hidden="true">✓</span>{it}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
          <Reveal className="rounded-2xl border border-line bg-white p-7 md:p-8">
            <h2 className="mb-5 text-2xl text-bdm-night">Crédits</h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {bankConditions.credits.map((c) => <li key={c} className="rounded-xl bg-bdm-sand px-5 py-4 text-sm font-semibold text-ink">{c}</li>)}
            </ul>
          </Reveal>
          <p className="text-sm text-muted">
            Informations reprises du site officiel de la BDM-SA, données à titre indicatif. Pour toute précision, <Link to="/agences" className="font-semibold text-bdm-blue underline underline-offset-4">rendez-vous en agence</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
