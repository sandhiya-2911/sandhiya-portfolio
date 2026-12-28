
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Code2, Globe, Wrench } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS = {
  languages: Code2,
  web: Globe,
  ml: Brain,
  tools: Wrench,
} as const;

type FilterId = 'all' | SkillCategory['id'];

const FILTER_OPTIONS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'tools', label: 'Tools' },
];

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterId>('all');
  const sectionRef = useRef<HTMLElement>(null);

  const visibleCategories =
    filter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === filter);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-glow',
        { opacity: 0.15, scale: 0.8 },
        {
          opacity: 0.55,
          scale: 1.15,
          duration: 2.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        }
      );

      gsap.fromTo(
        '.skills-filter',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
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
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden py-20 md:py-28 scroll-mt-20 bg-[#070c1b]/55 border-y border-slate-800/50"
    >
      {/* Soft animated background glow */}
      <div
        className="skills-glow pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-cyan-500/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          id="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
            <div className="[&>div]:mb-0">
              <SectionHeading
                index="02"
                title="Technical Skills"
                subtitle="Languages, web fundamentals, machine learning libraries, and tools I work with."
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter technical skills by category"
              className="skills-filter flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0a1226] border border-slate-800/80 self-start md:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(option.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      active
                        ? 'bg-gradient-to-r from-blue-600/90 via-cyan-500/90 to-violet-600/90 text-white shadow-lg shadow-cyan-500/10'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            visibleCategories.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'
          } gap-6`}
          layout
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id];

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 45, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -8, scale: 1.015 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.92, y: 20 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                    layout: { duration: 0.35 },
                  }}
                  className="surface-card group relative rounded-2xl p-6 flex flex-col border border-slate-800/70 hover:border-cyan-400/40 transition-colors duration-500"
                >
                  {/* Card corner glow */}
                  <div
                    className="pointer-events-none absolute top-0 right-0 w-28 h-28 rounded-full bg-cyan-400/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center gap-3 mb-4">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.12 }}
                      transition={{ type: 'spring', stiffness: 250 }}
                      className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 via-cyan-500/15 to-violet-500/20 flex items-center justify-center text-cyan-300 shrink-0"
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </motion.div>

                    <h3 className="font-display text-base font-semibold text-white leading-snug">
                      {category.label}
                    </h3>
                  </div>

                  <p className="relative text-xs text-slate-400 leading-relaxed mb-5">
                    {category.description}
                  </p>

                  <ul className="relative mt-auto divide-y divide-slate-800/75 border-t border-slate-800/75">
                    {category.skills.map((skill, idx) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: 0.18 + idx * 0.07,
                        }}
                        className="py-2.5 flex items-center justify-between text-sm font-medium text-slate-100"
                      >
                        <span className="transition-colors duration-300 group-hover:text-white">
                          {skill}
                        </span>

                        <span className="font-mono text-[11px] text-cyan-400/75 tabular-nums">
                          0{idx + 1}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
