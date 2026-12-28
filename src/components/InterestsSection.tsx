import { useEffect, useRef } from 'react';
import { BrainCircuit, Cpu, Shield } from 'lucide-react';
import {
  motion,
  useReducedMotion,
} from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { AREAS_OF_INTEREST } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const INTEREST_ICONS = {
  ml: BrainCircuit,
  ai: Cpu,
  cybersecurity: Shield,
} as const;

export function InterestsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Card entrance animation
      gsap.fromTo(
        '.interest-card',
        {
          opacity: 0,
          y: 55,
          rotateX: 6,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );

      // Background glow animation
      gsap.to('.interests-glow', {
        scale: 1.25,
        opacity: 0.8,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="interests"
      aria-labelledby="interests-heading"
      className="relative py-20 md:py-28 scroll-mt-20 bg-[#070c1b]/55 border-y border-slate-800/50 overflow-hidden"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="interests-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative max-w-6xl mx-auto px-6">

        {/* Section heading */}
        <div id="interests-heading">
          <SectionHeading
            index="06"
            title="Areas of Interest"
            subtitle="Core technical domains where I focus my curiosity, coursework, and self-directed learning."
          />
        </div>

        {/* Interest cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AREAS_OF_INTEREST.map((interest, index) => {
            const Icon = INTEREST_ICONS[interest.id];

            return (
              <motion.article
                key={interest.id}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: -9,
                        transition: {
                          type: 'spring',
                          stiffness: 260,
                          damping: 18,
                        },
                      }
                }
                whileTap={
                  prefersReducedMotion
                    ? undefined
                    : { scale: 0.98 }
                }
                className="interest-card group relative surface-card rounded-2xl p-7 flex flex-col overflow-hidden border border-slate-700/40 hover:border-cyan-400/50 transition-colors duration-300"
              >
                {/* Card background glow */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: 0.45 }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 1, scale: 1.2 }
                  }
                  transition={{ duration: 0.4 }}
                  className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br from-blue-500/20 via-cyan-400/20 to-violet-500/25 blur-2xl"
                />

                {/* Top accent */}
                <div className="absolute top-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon and number */}
                <div className="relative flex items-center justify-between mb-6">

                  <motion.div
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            rotate: 12,
                            scale: 1.12,
                          }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 250,
                      damping: 12,
                    }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-violet-500/20 border border-cyan-400/10 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/5"
                  >
                    <Icon
                      className="w-7 h-7"
                      aria-hidden="true"
                    />
                  </motion.div>

                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {interest.index}
                  </span>
                </div>

                {/* Content */}
                <h3 className="relative font-display text-xl font-semibold text-white mb-3 group-hover:text-cyan-200 transition-colors duration-300">
                  {interest.title}
                </h3>

                <p className="relative text-sm text-slate-400 leading-relaxed">
                  {interest.description}
                </p>

                {/* Bottom accent */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { scaleX: 0 }
                  }
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.8,
                    delay: prefersReducedMotion ? 0 : index * 0.12,
                    ease: 'easeOut',
                  }}
                  className="relative origin-left h-px mt-7 bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}