import { MdEmojiEvents, MdFormatListNumbered, MdScale, MdStar } from 'react-icons/md';
import { weightInKg } from '../api';

const number = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 });

/** Summary cards: entries logged, total volume, heaviest lift, most-logged exercise. */
function StatsBar({ exercises }) {
  const volumeKg = exercises.reduce((sum, e) => sum + e.reps * weightInKg(e), 0);

  const heaviest = exercises.reduce(
    (best, e) => (!best || weightInKg(e) > weightInKg(best) ? e : best),
    null,
  );

  const counts = new Map();
  for (const e of exercises) {
    const key = e.name.trim().toLowerCase();
    const entry = counts.get(key) ?? { name: e.name, count: 0 };
    entry.count += 1;
    counts.set(key, entry);
  }
  const favourite = [...counts.values()].sort((a, b) => b.count - a.count)[0];

  const stats = [
    { icon: MdFormatListNumbered, label: 'Entries logged', value: number.format(exercises.length) },
    { icon: MdScale, label: 'Total volume', value: number.format(volumeKg), unit: 'kg' },
    {
      icon: MdEmojiEvents,
      label: 'Heaviest lift',
      value: heaviest ? number.format(heaviest.weight) : '–',
      unit: heaviest ? `${heaviest.unit} · ${heaviest.name}` : '',
    },
    { icon: MdStar, label: 'Most logged', value: favourite?.name ?? '–', text: true },
  ];

  return (
    <section className="stats" aria-label="Summary">
      {stats.map(({ icon: Icon, label, value, unit, text }) => (
        <div className="card stat" key={label}>
          <div className="stat-label"><Icon aria-hidden /> {label}</div>
          <div className={`stat-value${text ? ' text' : ''}`} title={text ? value : undefined}>
            {value}{unit && <small>{unit}</small>}
          </div>
        </div>
      ))}
    </section>
  );
}

export default StatsBar;
