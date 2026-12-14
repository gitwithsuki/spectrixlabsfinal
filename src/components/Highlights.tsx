import { useEffect, useRef, useState } from 'react';
import { Waves, Binary, FlaskConical, Users } from 'lucide-react';
import { LAB_TRACKS, TOTAL_LEVELS, TEAM } from '@/data/site';

type Counter = {
  icon: typeof Waves;
  label: string;
  target: number;
  suffix?: string;
};

function useCountUp(target: number, active: boolean, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active || target === 0) return;
    let rafId = 0;
    const start = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round(ease(t) * target));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, duration]);

  return value;
}

function CounterCard({ counter, active }: { counter: Counter; active: boolean }) {
  const value = useCountUp(counter.target, active);
  const display = counter.suffix && value > 0 ? `${value}${counter.suffix}` : String(value);

  return (
    <div className="glass-card p-8 text-center transition-all duration-500 hover:border-volt-400/40 hover:shadow-card-cyan">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-volt-500/10 border border-volt-400/30 text-volt-300">
        <counter.icon className="h-6 w-6" />
      </span>
      <p className="mt-5 font-display text-5xl font-bold text-white tabular-nums">{display}</p>
      <p className="mt-3 text-sm font-medium uppercase tracking-wider text-slate-400">
        {counter.label}
      </p>
    </div>
  );
}

export default function Highlights() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    if (mq.matches) setInView(true);
    return () => observer.disconnect();
  }, []);

  const counters: Counter[] = [
    { icon: Waves, label: LAB_TRACKS.analog.label, target: LAB_TRACKS.analog.count },
    { icon: Binary, label: LAB_TRACKS.digital.label, target: LAB_TRACKS.digital.count },
    { icon: FlaskConical, label: 'Virtual Labs', target: TOTAL_LEVELS },
  ];
  if (TEAM.length > 0) {
    counters.push({ icon: Users, label: 'Team Members', target: TEAM.length });
  }

  return (
    <section id="highlights" className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt-400/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 px-4">
          <p className="section-heading-tag">{'< Metrics />'}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            PLATFORM HIGHLIGHTS
          </h2>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-volt-400 to-transparent" />
        </div>

        <div
          ref={ref}
          className={`grid gap-6 sm:grid-cols-2 ${counters.length >= 4 ? 'lg:grid-cols-4' : 'sm:grid-cols-3'}`}
        >
          {counters.map((c) => (
            <CounterCard key={c.label} counter={c} active={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
