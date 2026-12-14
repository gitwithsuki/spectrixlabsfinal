import { Github, Linkedin, Mail, User } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { TEAM } from '@/data/site';

export default function Developers() {
  if (TEAM.length === 0) return null;

  return (
    <section id="developers" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="{' Team }"
          title="MEET THE DEVELOPERS"
          description="The engineers behind SPECTRIX — building the next generation of interactive electronics education."
        />

        <div
          className={`grid gap-6 sm:grid-cols-2 ${TEAM.length > 2 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'}`}
        >
          {TEAM.map((dev) => (
            <article
              key={dev.name}
              className="group glass-card p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-volt-400/40 hover:shadow-card-cyan"
            >
              <div className="relative mx-auto h-24 w-24">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-volt-400/30 bg-midnight-700 text-2xl font-display font-bold text-volt-300 transition-all duration-500 group-hover:border-volt-400/70 group-hover:shadow-glow-cyan">
                  {dev.initials}
                </div>
                <span className="absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-midnight-600 border border-white/10 text-slate-400">
                  <User className="h-3.5 w-3.5" />
                </span>
              </div>

              <h3 className="mt-6 font-display text-lg font-semibold text-white">{dev.name}</h3>
              {dev.role && (
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-volt-400">
                  {dev.role}
                </p>
              )}
              <p className="mt-1 text-sm text-slate-500">{dev.department}</p>

              <div className="mt-6 flex items-center justify-center gap-3">
                {dev.github && (
                  <a
                    href={dev.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dev.name} on GitHub`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:border-volt-400/50 hover:text-volt-300 hover:shadow-glow-cyan"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {dev.linkedin && (
                  <a
                    href={dev.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dev.name} on LinkedIn`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:border-volt-400/50 hover:text-volt-300 hover:shadow-glow-cyan"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {dev.email && (
                  <a
                    href={`mailto:${dev.email}`}
                    aria-label={`Email ${dev.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:border-volt-400/50 hover:text-volt-300 hover:shadow-glow-cyan"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
