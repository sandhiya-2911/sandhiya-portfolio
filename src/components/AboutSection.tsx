
import { GraduationCap, MapPin, Calendar, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const educationFacts = [
    {
      label: 'Degree',
      value: PROFILE.degree,
      icon: GraduationCap,
    },
    {
      label: 'Institution',
      value: PROFILE.college,
      icon: MapPin,
    },
    {
      label: 'Academic Period',
      value: PROFILE.period,
      icon: Calendar,
      tabular: true,
    },
    {
      label: 'Focus Areas',
      value: 'Web Development · Machine Learning · AI · Cybersecurity',
      icon: Compass,
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section heading animation */}
        <motion.div
          id="about-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <SectionHeading
            index="01"
            title="About Me"
            subtitle="A brief introduction to my academic background and the areas I enjoy exploring."
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* About introduction animation */}
          <motion.div
            className="lg:col-span-7 surface-card rounded-2xl p-7 sm:p-9 flex flex-col justify-center"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="text-base sm:text-[17px] text-slate-200 leading-[1.85] max-w-[65ch]">
              {PROFILE.about}
            </p>
          </motion.div>

          {/* Academic profile animation */}
          <motion.div
            className="lg:col-span-5 surface-card rounded-2xl p-7 sm:p-8 flex flex-col justify-center"
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="font-display text-lg font-semibold text-white mb-6">
              Academic Profile
            </h3>

            <dl className="divide-y divide-slate-800/80">
              {educationFacts.map(({ label, value, icon: Icon, tabular }, index) => (
                <motion.div
                  key={label}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + index * 0.12,
                  }}
                >
                  <Icon
                    className="w-4 h-4 text-cyan-400 mt-1 shrink-0"
                    aria-hidden="true"
                  />

                  <div>
                    <dt className="text-xs font-medium text-slate-400 mb-0.5">
                      {label}
                    </dt>

                    <dd
                      className={`text-sm font-medium text-slate-100 leading-snug ${
                        tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      {value}
                    </dd>
                  </div>
                </motion.div>
              ))}
            </dl>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
