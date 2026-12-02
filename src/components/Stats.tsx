import { stats, type Stat } from '../data/content';
import { useCountUp } from '../hooks/useReveal';
import { Reveal } from './ui';

function StatItem({ s }: { s: Stat }) {
  const { ref, value } = useCountUp(s.value, 1600, s.format === 'year' ? 1900 : 0);
  const shown = s.format === 'year' ? String(value) : value.toLocaleString('fr-FR');
  return (
    <div className="border-line p-7 max-sm:border-b sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
      <b ref={ref as never} className="block font-display text-4xl leading-none text-bdm-blue tabular-nums">
        {s.prefix}
        {shown}
        {s.suffix && <small className="text-lg text-bdm-green">{s.suffix}</small>}
      </b>
      <span className="mt-2.5 block text-sm text-muted">{s.label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <div id="chiffres" className="relative z-10 mx-auto -mt-16 max-w-7xl px-6 lg:px-8">
      <Reveal className="grid rounded-2xl bg-white shadow-[0_24px_60px_-20px_rgba(4,36,63,.35)] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatItem key={s.label} s={s} />
        ))}
      </Reveal>
    </div>
  );
}
