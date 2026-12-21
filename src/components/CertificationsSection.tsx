import { Award, Cloud, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

function getIssuerIcon(issuer: string) {
  if (issuer === 'AWS') return Cloud;
  if (issuer === 'Fortinet') return ShieldCheck;
  return Award;
}

export function CertificationsSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-20 md:py-28 scroll-mt-20 bg-[#070c1b]/55 border-y border-slate-800/50"
    >
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div id="certifications-heading">
          <SectionHeading
            index="04"
            title="Certifications"
            subtitle="Foundational certifications completed across cloud computing, cybersecurity, and professional readiness."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => {
            const Icon = getIssuerIcon(cert.issuer);
            return (
              <article
                key={cert.id}
                className="group relative surface-card rounded-2xl p-6 flex flex-col overflow-hidden hover:-translate-y-1"
              >
                {/* Certificate-style top accent bar */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-500/80 via-cyan-400/80 to-violet-500/80 opacity-65 group-hover:opacity-100 transition-opacity"
                />

                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-violet-500/20 flex items-center justify-center text-cyan-300 shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {cert.index}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-white leading-snug mb-3">
                  {cert.title}
                </h3>

                <div className="mt-auto pt-4 border-t border-slate-800/75 text-xs text-slate-400">
                  <span className="text-slate-200 font-medium">{cert.issuer}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                  <span>{cert.domain}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
