import { Link } from 'react-router';
import { banks, contact, legalLinks, nav, slug, usefulLinks } from '../data/content';
import { asset } from '../asset';

export default function Footer() {
  return (
    <>
      <div className="bg-bdm-blue py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 lg:px-8">
          <h2 className="max-w-2xl text-3xl md:text-4xl">Investisseurs, partenaires, talents : construisons ensemble la banque de demain.</h2>
          <div className="flex flex-wrap gap-3.5">
            <Link to="/investisseurs" className="rounded-full bg-bdm-green px-6 py-3.5 font-bold transition hover:bg-[#178233]">Espace investisseurs</Link>
            <Link to="/carrieres" className="rounded-full border-[1.5px] border-white/45 px-6 py-3.5 font-bold transition hover:bg-white/10">Nous rejoindre</Link>
          </div>
        </div>
      </div>
      <footer className="bg-bdm-night pt-16 pb-8 text-sm text-[#A9C2DA]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="mb-4 flex items-center gap-3.5">
                <img src={asset('/logo.png')} alt="" className="h-14 rounded-lg bg-white p-1.5" />
                <b className="font-display text-xl text-white">Groupe BDM</b>
              </div>
              <p>Siège central : {contact.address}</p>
              {contact.phone && <p className="mt-2">{contact.phone}</p>}
              {contact.email && <p className="mt-1">{contact.email}</p>}
            </div>
            <div>
              <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-white">Le Groupe</h5>
              <ul className="space-y-2.5">{nav.map((n) => <li key={n.href}><Link to={n.href} className="hover:text-white">{n.label}</Link></li>)}</ul>
            </div>
            <div>
              <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-white">Nos banques</h5>
              <ul className="space-y-2.5">{banks.map((b) => <li key={b.code}><Link to={`/banques#${slug(b.code)}`} className="hover:text-white">{b.code} — {b.country}</Link></li>)}</ul>
            </div>
            <div>
              <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-white">Liens utiles</h5>
              <ul className="space-y-2.5">
                {usefulLinks.map((l) => <li key={l.label}><Link to={l.href} className="hover:text-white">{l.label}</Link></li>)}
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-2.5 border-t border-white/10 pt-6 text-xs">
            <span>© {new Date().getFullYear()} Groupe BDM — Tous droits réservés</span>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {legalLinks.map((l) => <li key={l.href}><Link to={l.href} className="hover:text-white">{l.label}</Link></li>)}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
