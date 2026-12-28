
import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Flag, Layers, Users, ArrowUpRight, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

function getEventIcon(type: string) {
  if (type === 'Hackathon') return Layers;
  if (type === 'Presentation') return Users;
  return Flag;
}

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.achievement-card',
        { opacity: 0, y: 55, rotateX: 8 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.achievements-grid',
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
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-28 w-80 h-80 rounded-full bg-blue-500/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -right-28 w-80 h-80 rounded-full bg-violet-500/[0.08] blur-[110px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          id="achievements-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <SectionHeading
            index="05"
            title="Competitions & Achievements"
            subtitle="Hackathons, technical symposiums, project presentations, and competitions I have participated in."
          />
        </motion.div>

        <div className="achievements-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = getEventIcon(item.type);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileHover={{
                  y: -9,
                  scale: 1.015,
                  transition: { duration: 0.3 },
                }}
                className="achievement-card group relative surface-card rounded-2xl p-6 flex flex-col overflow-hidden border border-slate-800/70 hover:border-violet-400/40 transition-colors duration-500"
              >
                {/* Animated accent */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Hover glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 w-36 h-36 rounded-full bg-violet-400/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative flex items-center justify-between gap-3 mb-6">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ type: 'spring', stiffness: 250 }}
                    className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-violet-500/20 flex items-center justify-center text-cyan-300 border border-cyan-400/10"
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </motion.div>

                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {item.index}
                  </span>
                </div>

                <div className="relative">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] font-semibold text-cyan-300/80 mb-3">
                    <Award className="w-3.5 h-3.5" />
                    {item.type}
                  </div>

                  <h3 className="font-display text-lg font-semibold text-white leading-snug mb-3 group-hover:text-cyan-100 transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {item.organizer}
                  </p>
                </div>

                <div className="relative mt-auto pt-4 border-t border-slate-800/75 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">
                      Participation
                    </p>
                    <span className="text-sm text-cyan-300 font-medium">
                      {item.role}
                    </span>
                  </div>

                  <motion.div
                    whileHover={{ x: 4, y: -4 }}
                    className="w-8 h-8 rounded-full border border-slate-700/80 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 group-hover:border-cyan-400/40 transition-colors duration-300 shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
