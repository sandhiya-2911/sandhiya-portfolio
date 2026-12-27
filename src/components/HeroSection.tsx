
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background grid animation
      gsap.fromTo(
        '.hero-gsap-grid',
        {
          opacity: 0,
          scale: 1.03,
        },
        {
          opacity: 0.45,
          scale: 1,
          duration: 1.6,
          ease: 'power2.out',
        }
      );

      // Profile image ambient glow animation
      gsap.fromTo(
        '.hero-ambient-halo',
        {
          opacity: 0.3,
          scale: 0.85,
        },
        {
          opacity: 0.8,
          scale: 1,
          duration: 2,
          delay: 0.4,
          ease: 'power2.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      className="relative min-h-[calc(100vh-4rem)] pt-28 pb-16 md:pt-32 md:pb-20 flex flex-col justify-center overflow-hidden"
    >
      {/* GSAP animated background grid */}
      <div
        aria-hidden="true"
        className="hero-gsap-grid subtle-grid pointer-events-none absolute inset-0"
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Column: Motion animated introduction */}
          <motion.div
            className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <motion.h1
              className="font-display font-bold tracking-tight text-white leading-[1.06] text-[clamp(2.5rem,5vw,4.25rem)] mb-4"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-gradient">{PROFILE.name}</span>
            </motion.h1>

            <motion.p
              className="font-display text-lg sm:text-xl md:text-2xl text-slate-100 font-medium leading-snug max-w-2xl mx-auto lg:mx-0 mb-2.5"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {PROFILE.primaryRole}
            </motion.p>

            <motion.p
              className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {PROFILE.secondaryRoles}
            </motion.p>
          </motion.div>

          {/* Right Column: Animated profile portrait */}
          <motion.div
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: 'easeOut'
            }}
          >
            <motion.div
              className="relative portrait-float"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              {/* GSAP animated ambient halo */}
              <div
                aria-hidden="true"
                className="hero-ambient-halo absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-violet-600/35 blur-3xl opacity-80"
              />

              {/* Rotating gradient ring border */}
              <div className="relative w-64 h-64 sm:w-76 sm:h-76 md:w-80 md:h-80 rounded-full p-[4px] shadow-[0_0_55px_-12px_rgba(34,211,238,0.45),0_0_90px_-20px_rgba(139,92,246,0.4)]">
                <div
                  aria-hidden="true"
                  className="portrait-ring-spin absolute inset-0 rounded-full"
                />

                {/* Inner dark separator */}
                <div className="relative w-full h-full rounded-full p-[5px] bg-[#050914]">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[#1b1e23]">
                    {!imgError ? (
                      <img
                        src={PROFILE.photoPath}
                        alt="Portrait photograph of Sandhiya B"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-center select-none pointer-events-none"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 via-slate-900 to-violet-900 text-3xl font-display font-semibold text-cyan-200">
                        SB
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated scroll down button */}
        <motion.div
          className="mt-14 lg:mt-20 flex justify-center lg:justify-start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <motion.a
            href="#about"
            whileHover={{ y: 5, color: '#67e8f9' }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-2 py-1"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            Scroll to explore
          </motion.a>
        </motion.div>
      </div>

      {/* Existing editorial marquee */}
      <div
        aria-hidden="true"
        className="mt-14 border-y border-slate-800/60 bg-[#070d1d]/60 py-3.5 overflow-hidden select-none"
      >
        <div className="marquee-track text-xs tracking-[0.14em] text-slate-400/90 font-medium">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10 pr-10 whitespace-nowrap">
              <span>Computer Science &amp; Engineering</span>
              <span className="text-cyan-400/60">·</span>
              <span>Web Development</span>
              <span className="text-blue-400/60">·</span>
              <span>Machine Learning</span>
              <span className="text-purple-400/60">·</span>
              <span>Artificial Intelligence</span>
              <span className="text-cyan-400/60">·</span>
              <span>Cybersecurity</span>
              <span className="text-blue-400/60">·</span>
              <span>Problem Solving</span>
              <span className="text-purple-400/60">·</span>
              <span>KPR Institute of Engineering and Technology</span>
              <span className="text-cyan-400/60">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
