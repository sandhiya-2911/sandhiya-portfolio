
import { useEffect, useRef } from 'react';
import { GraduationCap, MapPin, Calendar, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-glow',
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-fact',
        { opacity: 0, x: 35 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-facts',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden"
    >
      <div
        className="about-glow pointer-events-none absolute -top-10 left-1/4 w-72 h-72 rounded-full bg-cyan-500/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6">

        {/* Animated heading */}
        <motion.div
          id="about-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <SectionHeading
            index="01"
            title="About Me"
            subtitle="A brief introduction to my academic background and the areas I enjoy exploring."
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* Introduction card */}
          <motion.div
            className="lg:col-span-7 surface-card rounded-2xl p-7 sm:p-9 flex flex-col justify-center"
            initial={{ opacity: 0, x: -60, rotateY: -5 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            whileHover={{
              y: -6,
              transition: { duration: 0.3 },
            }}
          >
            <p className="text-base sm:text-[17px] text-slate-200 leading-[1.85] max-w-[65ch]">
              {PROFILE.about}
            </p>
          </motion.div>

          {/* Academic profile card */}
          <motion.div
            className="lg:col-span-5 surface-card rounded-2xl p-7 sm:p-8 flex flex-col justify-center"
            initial={{ opacity: 0, x: 60, rotateY: 5 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            whileHover={{
              y: -6,
              transition: { duration: 0.3 },
            }}
          >
            <h3 className="font-display text-lg font-semibold text-white mb-6">
              Academic Profile
            </h3>

            <dl className="about-facts divide-y divide-slate-800/80">
              {educationFacts.map(({ label, value, icon: Icon, tabular }, index) => (
                <motion.div
                  key={label}
                  className="about-fact py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.25 }}
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.2 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Icon
                      className="w-4 h-4 text-cyan-400 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                  </motion.div>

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
