import { Waves, Cpu, ChevronDown } from 'lucide-react';
import HeroCanvas from './HeroCanvas';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <HeroCanvas />
      <div className="aurora -left-24 top-1/4 h-96 w-96 bg-volt-500" aria-hidden="true" />
      <div className="aurora -right-24 bottom-10 h-96 w-96 bg-amberGlow-500" style={{ animationDelay: '-5s' }} aria-hidden="true" />

      <div className="hero-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(3,7,17,0.55)_70%,rgba(3,7,17,0.95)_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center">
        <p className="section-heading-tag animate-pulse-glow hero-rise" style={{ '--d': '100ms' } as React.CSSProperties}>SPECTRIX ENGINEERING LABS</p>

        <h1 style={{ '--d': '250ms' } as React.CSSProperties} className="hero-rise mt-6 font-display text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1]">
          WELCOME TO{' '}
          <span className="hero-gradient-text bg-gradient-to-r from-volt-300 via-neon-400 to-volt-500 bg-clip-text text-transparent">
            SPECTRIX
          </span>
        </h1>

        <p style={{ '--d': '450ms' } as React.CSSProperties} className="hero-rise mt-5 font-display text-lg sm:text-2xl font-semibold tracking-[0.25em] text-amberGlow-300/90 uppercase">
          Beyond Circuits. Beyond Limits.
        </p>

        <p style={{ '--d': '600ms' } as React.CSSProperties} className="hero-rise mt-7 max-w-2xl mx-auto text-slate-400 text-base sm:text-lg leading-relaxed">
          Your interactive destination to explore Analog and Digital Electronics through
          virtual circuit laboratories, real-time simulations and practical engineering
          experiments.
        </p>

        <div style={{ '--d': '750ms' } as React.CSSProperties} className="hero-rise mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/analog/index.html"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-midnight-950 bg-amberGlow-400 hover:bg-amberGlow-300 hover:shadow-glow-amber transition-all duration-300 hover:-translate-y-0.5"
          >
            <Waves className="h-5 w-5" />
            Explore Analog Electronics
          </a>
          <a
            href="/digital/index.html"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-volt-500/20 border border-volt-400/50 hover:bg-volt-500/30 hover:shadow-glow-cyan transition-all duration-300 hover:-translate-y-0.5"
          >
            <Cpu className="h-5 w-5 text-volt-300" />
            Explore Digital Electronics
          </a>
        </div>
      </div>

      <a
        href="#labs"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-volt-400/70 hover:text-volt-300 transition-colors"
        aria-label="Scroll to laboratory section"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" />
      </a>
    </section>
  );
}
