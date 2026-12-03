import { Link, useParams } from 'react-router';
import { news } from '../data/content';
import { Photo, usePageTitle } from '../components/ui';
import NotFoundPage from './NotFoundPage';

export default function ActualiteDetailPage() {
  const { slug } = useParams();
  const item = news.find((n) => n.slug === slug);
  usePageTitle(item?.title);
  if (!item) return <NotFoundPage />;
  const others = news.filter((n) => n.slug && n.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-bdm-night pt-40 pb-16 text-white md:pt-48">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,#0C65A9_0%,#073F6B_35%,#04243F_70%)]" />
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-[#9DC1E2]">
            <Link to="/" className="hover:text-white">Accueil</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link to="/actualites" className="hover:text-white">Actualités</Link>
          </nav>
          <span className="rounded-md bg-white px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-bdm-blue">{item.tag}</span>
          <h1 className="mt-5 mb-4 text-3xl leading-tight md:text-5xl">{item.title}</h1>
          <time className="text-[#9DC1E2]">{item.date}</time>
        </div>
      </section>
      <article className="py-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {item.image && (
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl bg-bdm-sand">
              <Photo src={item.image} alt={item.imageAlt} />
            </div>
          )}
          <p className="mb-6 text-xl font-semibold text-bdm-night">{item.text}</p>
          <div className="space-y-5 text-lg text-ink">
            {(item.body ?? []).map((p) => <p key={p}>{p}</p>)}
          </div>
          {item.source && (
            <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
              Source : <a href={item.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-bdm-blue underline underline-offset-4">communiqué sur www.bdm-sa.com</a>
            </p>
          )}
          <Link to="/actualites" className="mt-8 inline-flex font-bold text-bdm-blue">← Toutes les actualités</Link>
        </div>
      </article>
      {others.length > 0 && (
        <section className="bg-bdm-sand py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="mb-6 text-2xl text-bdm-night">À lire aussi</h2>
            <ul className="grid gap-5 md:grid-cols-3">
              {others.map((n) => (
                <li key={n.slug} className="rounded-2xl bg-white p-6">
                  <time className="text-xs font-semibold text-muted">{n.date}</time>
                  <h3 className="mt-2 font-sans text-lg font-bold text-bdm-night">
                    <Link to={`/actualites/${n.slug}`} className="hover:text-bdm-blue">{n.title}</Link>
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
