import { Link } from 'react-router';
import { digital } from '../data/offers';
import { PageHero, Reveal } from '../components/ui';

export default function BanqueDigitalePage() {
  return (
    <>
      <PageHero eyebrow="Banque digitale" title="Votre banque, partout et à toute heure" text="E-banking, portefeuille mobile, alertes SMS et guichets automatiques : les services à distance de la BDM-SA.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={digital.ebanking} target="_blank" rel="noopener noreferrer" className="rounded-full bg-bdm-green px-6 py-3 font-bold transition hover:bg-[#178233]">Accéder à BDMNET (e-banking)</a>
          <a href={digital.caurisweb} target="_blank" rel="noopener noreferrer" className="rounded-full border-[1.5px] border-white/45 px-6 py-3 font-bold transition hover:bg-white/10">Cauris-Web</a>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {digital.services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 80} className="flex flex-col rounded-2xl border border-line bg-white p-7">
              <h2 className="mb-3 text-xl text-bdm-night">{s.title}</h2>
              <p className="flex-1 text-[0.95rem] text-muted">{s.text}</p>
              {s.href && (
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="mt-5 font-bold text-bdm-blue">Se connecter →</a>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-bdm-sand py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-3 text-3xl text-bdm-night">Transferts d’argent et partenaires</h2>
            <p className="mb-8 max-w-2xl text-muted">Recevez et envoyez de l’argent en agence BDM-SA grâce à nos partenaires de transfert et de mobile money.</p>
            <ul className="flex flex-wrap gap-3">
              {digital.partners.map((p) => (
                <li key={p} className="rounded-xl bg-white px-5 py-3 font-bold text-bdm-night shadow-[0_6px_20px_-14px_rgba(4,36,63,.5)]">{p}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-12 rounded-2xl bg-white p-7">
            <h3 className="mb-2 text-xl text-bdm-night">Sécurité</h3>
            <p className="text-muted">
              La BDM-SA ne vous demandera jamais vos identifiants, mots de passe ou codes par e-mail, SMS ou téléphone. En cas de doute, contactez votre agence ou <Link to="/reclamation" className="font-semibold text-bdm-blue underline underline-offset-4">signalez-le</Link>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
