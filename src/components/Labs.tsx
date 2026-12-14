import { Waves, Binary, ArrowRight, Layers } from 'lucide-react';
import { LAB_TRACKS } from '@/data/site';

const LABS = [
  {
    title: LAB_TRACKS.analog.label,
    meta: `${LAB_TRACKS.analog.count} levels · ${LAB_TRACKS.analog.levels}`,
    description:
      'Explore filters, amplifiers, transistor circuits and analog electronic applications through guided virtual experiments.',
    href: LAB_TRACKS.analog.href,
    icon: Waves,
    cta: 'Enter Analog Lab',
    theme: {
      border: 'hover:border-amberGlow-400/60 hover:shadow-card-amber',
      iconWrap: 'bg-amberGlow-400/10 border-amberGlow-400/40 text-amberGlow-300 group-hover:shadow-glow-amber',
      pattern: 'text-amberGlow-400/[0.07]',
      badge: 'text-amberGlow-300 border-amberGlow-400/40 bg-amberGlow-400/10',
      cta: 'text-amberGlow-300 group-hover:gap-3',
    },
    svg: (
      <svg viewBox="0 0 320 120" className="h-full w-full" fill="none" aria-hidden="true">
        <path
          d="M0 60 Q 20 20, 40 60 T 80 60 T 120 60 T 160 60 T 200 60 T 240 60 T 280 60 T 320 60"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M0 60 Q 20 100, 40 60 T 80 60 T 120 60 T 160 60 T 200 60 T 240 60 T 280 60 T 320 60"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>
    ),
  },
  {
    title: LAB_TRACKS.digital.label,
    meta: `${LAB_TRACKS.digital.count} levels · ${LAB_TRACKS.digital.levels}`,
    description:
      'Explore logic gates, Boolean algebra, adders, digital circuits and practical digital experiments with real-time logic simulation.',
    href: LAB_TRACKS.digital.href,
    icon: Binary,
    cta: 'Enter Digital Lab',
    theme: {
      border: 'hover:border-volt-400/60 hover:shadow-card-cyan',
      iconWrap: 'bg-volt-500/10 border-volt-400/40 text-volt-300 group-hover:shadow-glow-cyan',
      pattern: 'text-volt-400/[0.07]',
      badge: 'text-volt-300 border-volt-400/40 bg-volt-500/10',
      cta: 'text-volt-300 group-hover:gap-3',
    },
    svg: (
      <svg viewBox="0 0 320 120" className="h-full w-full" fill="none" aria-hidden="true">
        <path
          d="M0 60 H20 V20 H60 V100 H100 V20 H140 V100 H180 V20 H220 V100 H260 V20 H300 V60 H320"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

export default function Labs() {
  return (
    <section id="labs" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 px-4">
          <p className="section-heading-tag">{'< Laboratories />'}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            CHOOSE YOUR LAB
          </h2>
          <p className="mt-5 text-slate-400 leading-relaxed text-base sm:text-lg max-w-2xl mx-auto">
            Two dedicated virtual laboratories, each with circuit simulations and practical
            experiments. Select a discipline to begin.
          </p>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-volt-400 to-transparent" />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {LABS.map((lab) => (
            <article
              key={lab.title}
              className={`group glass-card relative overflow-hidden p-8 transition-all duration-500 hover:-translate-y-2 ${lab.theme.border}`}
            >
              <div className={`absolute inset-0 overflow-hidden rounded-2xl ${lab.theme.pattern}`}>
                <div className="absolute -right-6 -top-6 h-40 w-40 opacity-100">{lab.svg}</div>
                <div className="absolute -left-8 bottom-0 h-32 w-52 opacity-60">{lab.svg}</div>
              </div>

              <div className="relative">
                <div className="flex items-start justify-between">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-xl border ${lab.theme.iconWrap} transition-shadow duration-500`}
                  >
                    <lab.icon className="h-7 w-7" />
                  </span>
                  <span className={`rounded-full border px-3 py-1 font-mono text-xs ${lab.theme.badge}`}>
                    {lab.title.startsWith('A') ? 'LAB 01' : 'LAB 02'}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-white">{lab.title}</h3>
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                  <Layers className="h-3.5 w-3.5" />
                  {lab.meta}
                </p>
                <p className="mt-3 text-slate-400 leading-relaxed">{lab.description}</p>

                <a
                  href={lab.href}
                  className={`mt-8 inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest ${lab.theme.cta} transition-all duration-300`}
                >
                  {lab.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
