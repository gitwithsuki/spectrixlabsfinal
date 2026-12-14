const TOPICS = [
  'Series & Parallel', 'Wheatstone Bridge', 'Diode Wave-Shaping', 'Power Supplies', 'Passive Filters',
  'BJT Amplifier', 'BJT Switching', 'Basic Logic Gates', 'Transistor Gates', 'Boolean Algebra & K-Maps',
  'Universal Gates', 'Adders & Parity', 'Arithmetic Circuits', 'BCD on a Breadboard',
];

export default function TopicMarquee() {
  const row = [...TOPICS, ...TOPICS];
  return (
    <div className="relative border-y border-white/10 bg-midnight-900/40 py-5" aria-label="Topics covered">
      <div className="marquee">
        <ul className="marquee-track gap-10 pr-10">
          {row.map((t, i) => (
            <li key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-slate-400">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-amberGlow-400" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
