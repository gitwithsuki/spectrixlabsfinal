import { useEffect, useState } from 'react';
import Logo from './Logo';

// The intro plays on every page load / reload (nothing is stored, no URL exceptions).
const SHOW = typeof window !== 'undefined';

// Circular "iris" reveal needs @property support; otherwise we fall back to a simple fade.
const IRIS = typeof CSS !== 'undefined' && 'registerProperty' in CSS;

const WAVE_PATH =
  'M0 100 C50 20 100 20 150 100 S250 180 300 100 S400 20 450 100 S550 180 600 100 H640 V40 H720 V160 H800 V40 H880 V160 H960 V40 H1040 V160 H1120 V100 H1200';

export default function Intro() {
  const [phase, setPhase] = useState<'show' | 'exit' | 'gone'>(SHOW ? 'show' : 'gone');

  useEffect(() => {
    if (!SHOW) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    root.classList.remove('intro-done');
    root.style.overflow = 'hidden';
    const t1 = window.setTimeout(() => {
      setPhase('exit');
      root.classList.add('intro-done');
      root.style.overflow = '';
    }, reduce ? 900 : 3000);
    const t2 = window.setTimeout(() => setPhase('gone'), reduce ? 1300 : 4100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      root.style.overflow = '';
    };
  }, []);

  if (phase === 'gone') return null;

  const skip = () => {
    document.documentElement.classList.add('intro-done');
    document.documentElement.style.overflow = '';
    setPhase('gone');
  };

  const exitClass = phase === 'exit' ? (IRIS ? 'intro-exit-iris' : 'intro-exit-fade') : '';

  return (
    <div className={`intro ${exitClass}`} role="presentation">
      <div className="intro-grid" aria-hidden="true" />
      <div className="intro-orb intro-orb-a" aria-hidden="true" />
      <div className="intro-orb intro-orb-b" aria-hidden="true" />

      {/* Signal: analog sine runs into a digital square wave, then flows into the bulb */}
      <svg className="intro-wave" viewBox="0 0 1200 200" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="introWave" x1="0" x2="1200" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="0.55" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#fb923c" />
          </linearGradient>
        </defs>
        <path d={WAVE_PATH} stroke="url(#introWave)" strokeWidth="3" strokeLinejoin="round" pathLength={1} className="intro-wave-path" />
      </svg>

      <div className="intro-stage" aria-hidden="true">
        <span className="intro-ring" style={{ '--d': '0s' } as React.CSSProperties} />
        <span className="intro-ring" style={{ '--d': '0.18s' } as React.CSSProperties} />
        <span className="intro-ring" style={{ '--d': '0.36s' } as React.CSSProperties} />
        <div className="intro-halo" />
        <div className="intro-bulb">
          <Logo className="intro-bulb-dim" />
          <Logo className="intro-bulb-lit" />
        </div>
      </div>

      <div className="intro-flash" aria-hidden="true" />

      <button type="button" className="intro-skip" onClick={skip}>
        Skip
      </button>
    </div>
  );
}
