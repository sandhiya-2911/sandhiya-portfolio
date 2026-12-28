
import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Award, Cloud, ShieldCheck, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

function getIssuerIcon(issuer: string) {
  if (issuer === 'AWS') return Cloud;
  if (issuer === 'Fortinet') return ShieldCheck;
  return Award;
}

export function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.certification-card',
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.certifications-grid',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative py-20 md:py-28 scroll-mt-20 bg-[#070c1b]/55 border-y border-slate-800/50 overflow-hidden"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 w-80 h-80 rounded-full bg-cyan-500/[0.08] blur-[110px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          id="certifications-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <SectionHeading
            index="04"
            title="Certifications"
            subtitle="Foundational certifications completed across cloud computing, cybersecurity, and professional readiness."
          />
        </motion.div>

        <div className="certifications-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => {
            const Icon = getIssuerIcon(cert.issuer);

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 25 }}
                whileHover={{
                  y: -9,
                  scale: 1.015,
                  transition: { duration: 0.3 },
                }}
                className="certification-card group relative surface-card rounded-2xl p-6 flex flex-col overflow-hidden border border-slate-800/70 hover:border-cyan-400/40 transition-colors duration-500"
              >
                {/* Top gradient accent */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 opacity-45 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Hover glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-14 -right-14 w-36 h-36 rounded-full bg-cyan-400/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative flex items-start justify-between gap-4 mb-6">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ type: 'spring', stiffness: 250 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-violet-500/20 flex items-center justify-center text-cyan-300 border border-cyan-400/10"
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </motion.div>

                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {cert.index}
                  </span>
                </div>

                <div className="relative flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] font-semibold text-cyan-300/80 mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  Certified Learning
                </div>

                <h3 className="relative font-display text-lg font-semibold text-white leading-snug mb-6 group-hover:text-cyan-100 transition-colors duration-300">
                  {cert.title}
                </h3>

                <div className="relative mt-auto pt-4 border-t border-slate-800/75 flex flex-col gap-2">
                  <span className="text-sm text-slate-100 font-semibold">
                    {cert.issuer}
                  </span>

                  <span className="text-xs text-slate-400">
                    {cert.domain}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
