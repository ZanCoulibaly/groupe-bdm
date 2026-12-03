import { engagements, sectionImages } from '../data/content';
import { Eyebrow, Photo, Reveal } from './ui';

export default function Engagement() {
  return (
    <section id="engagement" className="bg-bdm-sand py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative flex aspect-[4/3.4] items-end overflow-hidden rounded-3xl bg-gradient-to-br from-bdm-blue to-bdm-night p-9 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(124,224,154,.35),transparent_50%)]" />
          <div className="absolute inset-0 stripes opacity-70 [clip-path:polygon(55%_0,100%_0,100%_100%,15%_100%)]" />
          <Photo src={sectionImages.engagement.src} alt={sectionImages.engagement.alt} />
          {/* Voile bas : garde le texte lisible sur la photo */}
          <div className="absolute inset-0 bg-gradient-to-t from-bdm-night/85 via-bdm-night/20 to-transparent" />
          <div className="relative">
            <b className="block font-display text-4xl">Une banque utile</b>
            <span className="text-white/80">Emplois, logement, agriculture : financer ce qui compte.</span>
          </div>
        </Reveal>
        <Reveal>
          <Eyebrow>Engagement</Eyebrow>
          <h2 className="mt-3.5 mb-2 text-4xl leading-[1.1] text-bdm-night">Notre responsabilité, au-delà de la banque</h2>
          <ul className="mt-6">
            {engagements.map((e, i) => (
              <li key={e.title} className="flex gap-4 border-b border-line py-4.5">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#E8F5EC] font-extrabold text-bdm-green">{i + 1}</span>
                <div>
                  <b className="block text-bdm-night">{e.title}</b>
                  <span className="text-[0.95rem] text-muted">{e.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
