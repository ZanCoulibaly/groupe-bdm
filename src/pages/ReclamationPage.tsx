import { Link } from 'react-router';
import { contact } from '../data/content';
import { PageHero, Reveal } from '../components/ui';

const steps = [
  { title: 'Votre agence', text: 'Présentez votre réclamation à votre conseiller ou au chef d’agence : la plupart des demandes sont réglées sur place.' },
  { title: 'Le service Réclamations', text: `Si la réponse ne vous satisfait pas, écrivez à ${contact.complaints} en précisant vos nom, numéro de compte et l’objet de votre demande.` },
  { title: 'Par courrier', text: `BDM-SA, Service Réclamations — ${contact.address}.` },
];

export default function ReclamationPage() {
  return (
    <>
      <PageHero eyebrow="Réclamation" title="Une question, un désaccord ? Nous vous écoutons" text="La satisfaction de nos clients est notre priorité. Voici comment nous transmettre une réclamation.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${contact.complaints}`} className="rounded-full bg-bdm-green px-6 py-3 font-bold transition hover:bg-[#178233]">Écrire au service Réclamations</a>
          <Link to="/contact?objet=R%C3%A9clamation" className="rounded-full border-[1.5px] border-white/45 px-6 py-3 font-bold transition hover:bg-white/10">Formulaire en ligne</Link>
        </div>
      </PageHero>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3 lg:px-8">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="rounded-2xl border border-line bg-white p-7">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-bdm-blue font-bold text-white">{i + 1}</span>
              <h2 className="mb-2 text-xl text-bdm-night">{s.title}</h2>
              <p className="text-muted">{s.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-6 lg:px-8">
          <Reveal className="rounded-2xl bg-bdm-sand p-7 text-muted">
            Standard : <b className="text-ink">{contact.phone}</b> · E-mail : <a href={`mailto:${contact.email}`} className="font-semibold text-bdm-blue">{contact.email}</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
