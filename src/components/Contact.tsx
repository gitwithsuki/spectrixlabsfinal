import { useState, type FormEvent } from 'react';
import { Mail, Building2, CalendarDays } from 'lucide-react';
import { CONTACT_EMAIL, INSTITUTION, EVENT } from '@/data/site';

export default function Contact() {
  const [hovered, setHovered] = useState(false);

  // Nothing filled in yet — hide the section entirely.
  if (!CONTACT_EMAIL && !INSTITUTION && !EVENT) return null;

  const mailto = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : '';

  return (
    <section id="contact" className="relative py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="section-heading-tag">{'< Contact />'}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            GET IN TOUCH
          </h2>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-volt-400 to-transparent" />
        </div>

        <div className="glass-card p-10 text-center border-volt-400/30">
          {CONTACT_EMAIL && (
            <>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-volt-500/10 border border-volt-400/40 text-volt-300">
                <Mail className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                {hovered ? 'Opening your mail app…' : 'Reach us by email'}
              </h3>
              <p className="mt-3 text-slate-400">
                Questions about SPECTRIX or the labs? Write to us and we will get back to you.
              </p>
              <button
                type="button"
                onClick={() => {
                  window.location.href = mailto;
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-midnight-950 bg-volt-400 hover:bg-volt-300 hover:shadow-glow-cyan transition-all duration-300 whitespace-normal max-w-full"
              >
                <Mail className="h-5 w-5 shrink-0" />
                <span className="break-all">Email {CONTACT_EMAIL}</span>
              </button>
            </>
          )}

          {(INSTITUTION || EVENT) && (
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-slate-400">
              {INSTITUTION && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  <Building2 className="h-4 w-4 text-volt-300" />
                  {INSTITUTION}
                </span>
              )}
              {EVENT && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  <CalendarDays className="h-4 w-4 text-amberGlow-300" />
                  {EVENT}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
