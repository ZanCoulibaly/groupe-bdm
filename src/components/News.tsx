import { Link } from 'react-router';
import { news } from '../data/content';
import { Photo, Reveal, SectionHead } from './ui';

const covers = ['from-bdm-blue to-bdm-deep', 'from-bdm-green to-[#127A2F]', 'from-[#2C8BD6] to-bdm-blue'];

export default function News({ page = false }: { page?: boolean }) {
  return (
    <section id="actualites" className={page ? 'py-20' : 'py-28'}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {!page && <SectionHead eyebrow="Actualités" title="La vie du Groupe" more={{ to: '/actualites', label: 'Toutes les actualités' }} />}
        <div className="grid gap-5 md:grid-cols-3">
          {(page ? news : news.slice(0, 3)).map((n, i) => (
            <Reveal as="article" key={n.title} delay={(i % 3) * 90} className="group relative overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(4,36,63,.4)]">
              <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${covers[i % covers.length]}`}>
                <div className="absolute inset-0 stripes opacity-40 transition-transform duration-700 group-hover:scale-110 [clip-path:polygon(60%_0,100%_0,100%_100%,30%_100%)]" />
                <Photo src={n.image} alt={n.imageAlt} className="transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-md bg-white px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-bdm-blue">{n.tag}</span>
              </div>
              <div className="p-6">
                <time className="text-xs font-semibold text-muted">{n.date}</time>
                <h3 className="mt-2 mb-2.5 font-sans text-lg leading-snug font-bold text-bdm-night">
                  {n.slug ? <Link to={`/actualites/${n.slug}`} className="after:absolute after:inset-0 hover:text-bdm-blue">{n.title}</Link> : n.title}
                </h3>
                <p className="text-sm text-muted">{n.text}</p>
                {n.slug && <span className="mt-4 inline-flex text-sm font-bold text-bdm-blue">Lire la suite →</span>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
