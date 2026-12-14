import { GraduationCap, FlaskConical, Lightbulb } from 'lucide-react';
import SectionHeading from './SectionHeading';

const FEATURES = [
  {
    icon: GraduationCap,
    title: 'Learn Electronics',
    description:
      'Structured lessons that build a strong foundation, from basic components to complete circuit systems.',
  },
  {
    icon: FlaskConical,
    title: 'Interactive Simulations',
    description:
      'Adjust component values in real time and watch circuit behaviour respond instantly in the browser.',
  },
  {
    icon: Lightbulb,
    title: 'Practical Understanding',
    description:
      'Connect theory to real hardware behaviour through experiments that mirror the lab bench experience.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="{' Mission }"
          title="ABOUT SPECTRIX"
          description="SPECTRIX Engineering Labs is an interactive electronics learning platform designed to connect theoretical knowledge with practical circuit experimentation. Our objective is to make electronics education more visual, accessible and engaging through browser-based circuit simulations."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group glass-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-volt-400/40 hover:shadow-card-cyan"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-volt-500/10 border border-volt-400/30 text-volt-300 transition-shadow duration-500 group-hover:shadow-glow-cyan">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
