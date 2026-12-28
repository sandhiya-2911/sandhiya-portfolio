
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = nameRef.current?.querySelectorAll(
        '.hero-name-letter'
      );

      const intro = gsap.utils.toArray('.hero-intro-text');

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // Background animation
      tl.fromTo(
        '.hero-gsap-grid',
        { opacity: 0, scale: 1.05 },
        { opacity: 0.45, scale: 1, duration: 1.2 }
      );

      // Name: letter by letter
      if (letters?.length) {
        tl.fromTo(
          letters,
          {
            opacity: 0,
            y: 45,
            rotateX: -60,
            scale: 0.8,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.09,
            ease: 'back.out(1.5)',
          },
          '-=0.5'
        );
      }

      // Role and description appear after name
      tl.fromTo(
        intro,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.35,
        },
        '-=0.2'
      );

      // Glowing background
      tl.fromTo(
        '.hero-ambient-halo',
        { opacity: 0, scale: 0.7 },
        {
          opacity: 0.8,
          scale: 1,
          duration: 1.3,
        },
        0.2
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
      <div
        aria-hidden="true"
        className="hero-gsap-grid subtle-grid pointer-events-none absolute inset-0"
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Introduction */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <h1
              ref={nameRef}
              aria-label={PROFILE.name}
              className="font-display font-bold tracking-tight text-white leading-[1.06] text-[clamp(2.5rem,5vw,4.25rem)] mb-4"
            >
              <span className="text-gradient inline-flex">
                {PROFILE.name.split('').map((letter, index) => (
                  <span
                    key={index}
                    className="hero-name-letter inline-block"
                    style={{
                      opacity: 0,
                      transform: 'translateY(45px)',
                    }}
                  >
                    {letter === ' ' ? '\u00A0' : letter}
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-intro-text opacity-0 font-display text-lg sm:text-xl md:text-2xl text-slate-100 font-medium leading-snug max-w-2xl mx-auto lg:mx-0 mb-2.5">
              {PROFILE.primaryRole}
            </p>

            <p className="hero-intro-text opacity-0 text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {PROFILE.secondaryRoles}
            </p>
          </div>

          {/* Profile portrait */}
          <motion.div
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.div
              className="relative portrait-float"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div
                aria-hidden="true"
                className="hero-ambient-halo absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-violet-600/35 blur-3xl opacity-0"
              />

              <div className="relative w-64 h-64 sm:w-76 sm:h-76 md:w-80 md:h-80 rounded-full p-[4px] shadow-[0_0_55px_-12px_rgba(34,211,238,0.45),0_0_90px_-20px_rgba(139,92,246,0.4)]">
                <div
                  aria-hidden="true"
                  className="portrait-ring-spin absolute inset-0 rounded-full"
                />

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

        {/* Scroll button */}
        <motion.div
          className="mt-14 lg:mt-20 flex justify-center lg:justify-start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
        >
          <motion.a
            href="#about"
            whileHover={{ y: 5, color: '#67e8f9' }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-400 rounded px-2 py-1"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            Scroll to explore
          </motion.a>
        </motion.div>
      </div>

      {/* Editorial marquee */}
      <div
        aria-hidden="true"
        className="mt-14 border-y border-slate-800/60 bg-[#070d1d]/60 py-3.5 overflow-hidden select-none"
      >
        <div className="marquee-track text-xs tracking-[0.14em] text-slate-400/90 font-medium">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex items-center gap-10 pr-10 whitespace-nowrap"
            >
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
