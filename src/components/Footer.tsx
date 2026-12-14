import { Github, Linkedin, Twitter } from 'lucide-react';
import Logo from './Logo';
import { SOCIAL_LINKS } from '@/data/site';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Analog', href: '/analog/' },
  { label: 'Digital', href: '/digital/' },
  { label: 'Developers', href: '#developers' },
  { label: 'Contact', href: '#contact' },
];

const ICONS = { github: Github, linkedin: Linkedin, twitter: Twitter };

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-midnight-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-volt-500/15 border border-volt-400/40 text-volt-300">
                <Logo className="h-7 w-auto" />
              </span>
              <span className="font-display text-xl font-bold tracking-wide text-white">
                SPECTRI<span className="text-volt-400">X</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
              An interactive electronics learning platform connecting theory with practical
              circuit experimentation — beyond circuits, beyond limits.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-400 hover:text-volt-300 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {SOCIAL_LINKS.length > 0 && (
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
                Connect
              </h3>
              <div className="mt-4 flex gap-3">
                {SOCIAL_LINKS.map((s) => {
                  const Icon = ICONS[s.icon];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-volt-400/50 hover:text-volt-300 hover:shadow-glow-cyan"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 text-center">
          <p className="font-mono text-xs text-slate-500">
            © {new Date().getFullYear()} SPECTRIX Engineering Labs. All rights reserved.
          </p>
          <p className="mt-2 font-mono text-xs text-slate-500">
            <a href="/terms.html" className="underline underline-offset-4 hover:text-volt-300">Terms &amp; Conditions</a>
            {' · '}
            <a href="/privacy.html" className="underline underline-offset-4 hover:text-volt-300">Privacy Policy</a>
          </p>
          <p className="mt-2 font-mono text-[11px] text-slate-600 tracking-[0.2em] uppercase">
            Beyond Circuits. Beyond Limits.
          </p>
        </div>
      </div>
    </footer>
  );
}
