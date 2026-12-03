import { useMemo, useState } from 'react';
import { agencies } from '../data/agencies';
import { contact } from '../data/content';
import { PageHero } from '../components/ui';

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function AgencesPage() {
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const cities = useMemo(() => {
    const counts = new Map<string, number>();
    agencies.forEach((a) => counts.set(a.city, (counts.get(a.city) ?? 0) + 1));
    return [...counts].sort((a, b) => (a[0] === 'Bamako' ? -1 : b[0] === 'Bamako' ? 1 : a[0].localeCompare(b[0], 'fr')));
  }, []);
  const list = agencies.filter((a) => (!city || a.city === city) && (!q || norm(`${a.name} ${a.address} ${a.city}`).includes(norm(q))));

  return (
    <>
      <PageHero eyebrow="Nos agences" title="Un réseau de proximité dans tout le Mali" text={`${agencies.length} agences de la BDM-SA à Bamako et dans les régions. Standard : ${contact.phone}.`} />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 md:flex-row">
            <label className="flex-1">
              <span className="sr-only">Rechercher une agence</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une agence, un quartier…" className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-bdm-blue" />
            </label>
            <label>
              <span className="sr-only">Ville</span>
              <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-bdm-blue md:w-64">
                <option value="">Toutes les villes ({agencies.length})</option>
                {cities.map(([c, n]) => <option key={c} value={c}>{c} ({n})</option>)}
              </select>
            </label>
          </div>
          <p role="status" className="mb-5 text-sm font-semibold text-muted">{list.length} agence{list.length > 1 ? 's' : ''}</p>
          {list.length === 0 ? (
            <p className="rounded-2xl bg-bdm-sand p-8 text-center text-muted">Aucune agence ne correspond à votre recherche.</p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((a) => (
                <li key={a.name} className="flex flex-col rounded-2xl border border-line bg-white p-6">
                  <span className="mb-2 self-start rounded-md bg-[#E7F0F8] px-2 py-0.5 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-bdm-blue">{a.city}</span>
                  <h2 className="mb-1 font-sans text-lg font-bold text-bdm-night">{a.name}</h2>
                  <p className="flex-1 text-sm text-muted">{a.address}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm font-semibold">
                    {a.phone ? <a href={`tel:+223${a.phone.replace(/\s/g, '')}`} className="text-ink hover:text-bdm-blue">📞 (+223) {a.phone}</a> : <span className="text-muted">Tél. : standard</span>}
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`BDM-SA ${a.name} ${a.city} Mali`)}`} target="_blank" rel="noopener noreferrer" className="text-bdm-blue">Itinéraire →</a>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-8 text-xs text-muted">Liste reprise du site officiel www.bdm-sa.com. Les horaires et numéros peuvent évoluer : en cas de doute, appelez le standard.</p>
        </div>
      </section>
    </>
  );
}
