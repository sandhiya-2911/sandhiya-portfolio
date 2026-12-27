
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Code2, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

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

  const visibleCategories =
    filter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 md:py-28 scroll-mt-20 bg-[#070c1b]/55 border-y border-slate-800/50"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section heading animation */}
        <motion.div
          id="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
            <div className="[&>div]:mb-0">
              <SectionHeading
                index="02"
                title="Technical Skills"
                subtitle="Languages, web fundamentals, machine learning libraries, and tools I work with."
              />
            </div>

            {/* Interactive filter controls */}
            <div
              role="tablist"
              aria-label="Filter technical skills by category"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0a1226] border border-slate-800/80 self-start md:self-auto"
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
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      active
                        ? 'bg-gradient-to-r from-blue-600/90 via-cyan-500/90 to-violet-600/90 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Animated skill cards */}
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
                  initial={{ opacity: 0, y: 35, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -7 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    layout: { duration: 0.35 },
                  }}
                  className="surface-card rounded-2xl p-6 flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 via-cyan-500/15 to-violet-500/20 flex items-center justify-center text-cyan-300 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <h3 className="font-display text-base font-semibold text-white leading-snug">
                      {category.label}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    {category.description}
                  </p>

                  <ul className="mt-auto divide-y divide-slate-800/75 border-t border-slate-800/75">
                    {category.skills.map((skill, idx) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.35,
                          delay: 0.15 + idx * 0.07,
                        }}
                        className="py-2.5 flex items-center justify-between text-sm font-medium text-slate-100"
                      >
                        <span>{skill}</span>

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
