import { TrainFront, ArrowRight, CircuitBoard } from 'lucide-react';

const MINI_PROJECTS = [
  {
    title: 'Railway Level Crossing Indicator',
    description:
      'A hackathon mini project with a live railway track and far-zone gate simulation, a solderless breadboard circuit, an SR-latch logic diagram, truth table and verification matrix.',
    tags: ['Live Simulator', 'Breadboard', 'SR Latch', 'Safety'],
    href: '/mini-project/index.html',
  },
];

export default function MiniProject() {
  return (
    <section id="mini-project" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 px-4">
          <p className="section-heading-tag">{'< Mini Project />'}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            MINI PROJECT
          </h2>
          <p className="mt-5 text-slate-400 leading-relaxed text-base sm:text-lg max-w-2xl mx-auto">
            A hands-on build that puts the lab concepts to work in a real-world safety application.
          </p>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-amberGlow-400 to-transparent" />
        </div>

        <div className="grid gap-8">
          {MINI_PROJECTS.map((p) => (
            <article
              key={p.title}
              className="group glass-card relative overflow-hidden p-8 transition-all duration-500 hover:-translate-y-2 hover:border-amberGlow-400/60"
            >
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-amberGlow-400/40 bg-amberGlow-500/10 text-amberGlow-300">
                      <TrainFront className="h-7 w-7" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amberGlow-400/40 bg-amberGlow-500/10 px-3 py-1 font-mono text-xs text-amberGlow-300">
                      <CircuitBoard className="h-3.5 w-3.5" />
                      HACKATHON
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">{p.title}</h3>
                  <p className="mt-3 max-w-2xl text-slate-400 leading-relaxed">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-slate-400">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={p.href}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-amberGlow-400 px-6 py-3 text-sm font-semibold text-midnight-950 transition-all duration-300 hover:bg-amberGlow-300 group-hover:gap-3"
                >
                  Open Mini Project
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
