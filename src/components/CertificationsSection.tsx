
import { motion } from 'motion/react';
import { Award, Cloud, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function getIssuerIcon(issuer: string) {
  if (issuer === 'AWS') return Cloud;
  if (issuer === 'Fortinet') return ShieldCheck;
  return Award;
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-20 md:py-28 scroll-mt-20 bg-[#070c1b]/55 border-y border-slate-800/50"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading animation */}
        <motion.div
          id="certifications-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            index="04"
            title="Certifications"
            subtitle="Foundational certifications completed across cloud computing, cybersecurity, and professional readiness."
          />
        </motion.div>

        {/* Certificate cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, index) => {
            const Icon = getIssuerIcon(cert.issuer);

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="group relative surface-card rounded-2xl p-6 flex flex-col overflow-hidden"
              >
                {/* Animated top accent bar */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 + index * 0.15,
                  }}
                  className="absolute top-0 inset-x-0 h-[2px] origin-left bg-gradient-to-r from-blue-500/80 via-cyan-400/80 to-violet-500/80 opacity-65 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-4 mb-5">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.12 }}
                    transition={{ duration: 0.3 }}
                    className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-violet-500/20 flex items-center justify-center text-cyan-300 shrink-0"
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </motion.div>

                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {cert.index}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-white leading-snug mb-3">
                  {cert.title}
                </h3>

                <div className="mt-auto pt-4 border-t border-slate-800/75 text-xs text-slate-400">
                  <span className="text-slate-200 font-medium">
                    {cert.issuer}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">
                    ·
                  </span>
                  <span>{cert.domain}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
