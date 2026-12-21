import { BrainCircuit, Cpu, Shield } from 'lucide-react';
import { AREAS_OF_INTEREST } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

const INTEREST_ICONS = {
  ml: BrainCircuit,
  ai: Cpu,
  cybersecurity: Shield,
} as const;

export function InterestsSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="py-20 md:py-28 scroll-mt-20 bg-[#070c1b]/55 border-y border-slate-800/50"
    >
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div id="interests-heading">
          <SectionHeading
            index="06"
            title="Areas of Interest"
            subtitle="Core technical domains where I focus my curiosity, coursework, and self-directed learning."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AREAS_OF_INTEREST.map((interest) => {
            const Icon = INTEREST_ICONS[interest.id];
            return (
              <article
                key={interest.id}
                className="group relative surface-card rounded-2xl p-7 flex flex-col hover:-translate-y-1 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br from-blue-500/12 via-cyan-400/10 to-violet-500/15 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity"
                />

                <div className="relative flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-violet-500/20 flex items-center justify-center text-cyan-300">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {interest.index}
                  </span>
                </div>

                <h3 className="relative font-display text-xl font-semibold text-white mb-3">
                  {interest.title}
                </h3>

                <p className="relative text-sm text-slate-400 leading-relaxed">
                  {interest.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
