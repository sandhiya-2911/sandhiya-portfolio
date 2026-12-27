
import { motion } from 'motion/react';
import { Flag, Layers, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function getEventIcon(type: string) {
  if (type === 'Hackathon') return Layers;
  if (type === 'Presentation') return Users;
  return Flag;
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading animation */}
        <motion.div
          id="achievements-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            index="05"
            title="Competitions & Achievements"
            subtitle="Hackathons, technical symposiums, project presentations, and competitions I have participated in."
          />
        </motion.div>

        {/* Achievement cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = getEventIcon(item.type);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="surface-card rounded-2xl p-6 flex flex-col"
              >
                <motion.div
                  className="flex items-center justify-between gap-3 mb-4"
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + index * 0.12,
                  }}
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ duration: 0.3 }}
                    className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/15 to-violet-500/20 flex items-center justify-center text-blue-300 shrink-0"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </motion.div>

                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {item.index}
                  </span>
                </motion.div>

                <h3 className="font-display text-lg font-semibold text-white leading-snug mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {item.organizer}
                </p>

                <div className="mt-auto pt-3.5 border-t border-slate-800/75 text-xs text-slate-400">
                  <span className="text-cyan-300 font-medium">
                    {item.role}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">
                    ·
                  </span>
                  <span>{item.type}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
