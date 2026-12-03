import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { contact } from '../data/content';
import { Eyebrow, Reveal } from './ui';

const subjects = ["Demande d'information", 'Particuliers', 'Entreprises & PME', 'Investisseurs', 'Presse', 'Carrières', 'Réclamation'];

/**
 * Formulaire de contact. Sans serveur, il ouvre la messagerie de l'utilisateur avec le message pré-rempli
 * (si contact.email est renseigné). Pour un envoi direct, branchez ici votre API ou un service de formulaires.
 */
export default function Contact({ page = false }: { page?: boolean }) {
  const [params] = useSearchParams();
  const objet = params.get('objet');
  const [status, setStatus] = useState<'idle' | 'ok' | 'nomail'>('idle');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!contact.email) {
      setStatus('nomail');
      return;
    }
    const body = `Nom : ${f.get('name')}\nE-mail : ${f.get('email')}\nPays : ${f.get('country')}\n\n${f.get('message')}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`[Site Groupe BDM] ${f.get('subject')}`)}&body=${encodeURIComponent(body)}`;
    setStatus('ok');
  };

  const field = 'w-full rounded-xl border-[1.5px] border-line bg-white px-4 py-3 text-base outline-none transition focus:border-bdm-blue focus:ring-4 focus:ring-bdm-blue/15';

  return (
    <section id="contact" className={`bg-bdm-sand ${page ? 'py-20' : 'py-28'}`}>
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.3fr_.7fr] lg:px-8">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-3.5 mb-8 text-4xl text-bdm-night md:text-5xl">Écrivez-nous</h2>
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-bdm-night">Nom complet *</span><input name="name" required autoComplete="name" className={field} /></label>
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-bdm-night">E-mail *</span><input name="email" type="email" required autoComplete="email" className={field} /></label>
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-bdm-night">Pays</span>
              <select name="country" className={field}>{['Mali', "Côte d'Ivoire", 'Burkina Faso', 'Guinée-Bissau', 'Sénégal', 'Togo', 'France', 'Espagne', 'Autre'].map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-bdm-night">Objet</span>
              <select name="subject" defaultValue={objet && subjects.includes(objet) ? objet : undefined} className={field}>{subjects.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="block sm:col-span-2"><span className="mb-1.5 block text-sm font-bold text-bdm-night">Message *</span><textarea name="message" required rows={6} className={field} /></label>
            <div className="sm:col-span-2">
              <button type="submit" className="rounded-full bg-bdm-green px-7 py-3.5 font-bold text-white transition hover:bg-[#178233]">Envoyer le message</button>
              {status === 'ok' && <p role="status" className="mt-4 rounded-xl bg-[#E8F5EC] px-4 py-3 font-semibold text-[#14692B]">Votre messagerie s’ouvre avec le message prêt à envoyer.</p>}
              {status === 'nomail' && <p role="alert" className="mt-4 rounded-xl bg-[#FFF6D6] px-4 py-3 font-semibold text-[#6B5200]">L’adresse e-mail de contact n’est pas encore configurée (src/data/content.ts).</p>}
            </div>
          </form>
        </Reveal>
        <Reveal className="self-start rounded-2xl bg-white p-8">
          <h3 className="mb-2 text-xl text-bdm-night">Siège du Groupe</h3>
          <p className="mb-6 text-muted">{contact.address}</p>
          <dl className="mb-6 space-y-1.5 text-sm">
            <div><dt className="inline font-bold">Tél. : </dt><dd className="inline"><a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className="hover:text-bdm-blue">{contact.phone}</a></dd></div>
            <div><dt className="inline font-bold">Fax : </dt><dd className="inline">{contact.fax}</dd></div>
            <div><dt className="inline font-bold">E-mail : </dt><dd className="inline"><a href={`mailto:${contact.email}`} className="text-bdm-blue">{contact.email}</a></dd></div>
            <div><dt className="inline font-bold">SWIFT : </dt><dd className="inline">{contact.swift}</dd></div>
          </dl>
          <h3 className="mb-2 text-xl text-bdm-night">Nos banques</h3>
          <p className="mb-6 text-muted">Les coordonnées des filiales figurent sur la page <Link to="/banques" className="text-bdm-blue underline underline-offset-4">Nos banques</Link>, et celles des agences au Mali sur <Link to="/agences" className="text-bdm-blue underline underline-offset-4">Nos agences</Link>.</p>
          <h3 className="mb-2 text-xl text-bdm-night">Réclamations</h3>
          <p className="text-muted">Écrivez à <a href={`mailto:${contact.complaints}`} className="font-semibold text-bdm-blue">{contact.complaints}</a> ou choisissez l’objet « Réclamation » dans le formulaire. <Link to="/reclamation" className="text-bdm-blue underline underline-offset-4">En savoir plus</Link></p>
        </Reveal>
      </div>
    </section>
  );
}
