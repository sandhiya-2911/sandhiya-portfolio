
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-panel',
        { opacity: 0, y: 55, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-panel',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.contact-detail',
        { opacity: 0, x: 25 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.contact-details',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 w-80 h-80 rounded-full bg-cyan-500/[0.08] blur-[110px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          id="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <SectionHeading
            index="07"
            title="Contact"
            subtitle="I am open to connecting for learning opportunities, collaborations, and internships."
          />
        </motion.div>

        <div className="contact-panel relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0b1530] via-[#0a1328] to-[#121536] border border-slate-700/70 p-8 sm:p-10 md:p-12 shadow-[0_24px_64px_-24px_rgba(34,211,238,0.22)]">
          {/* Animated glow effects */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-violet-600/15 blur-3xl"
            animate={{
              scale: [1.15, 1, 1.15],
              opacity: [0.4, 0.75, 0.4],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left content */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-400/[0.08] border border-cyan-400/15 text-cyan-300 text-xs font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Let's connect
              </div>

              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight mb-5 leading-tight">
                Let's connect and build something meaningful.
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mb-8">
                Feel free to reach out by email, explore my work on GitHub, or connect with me directly on LinkedIn. I am always glad to discuss web development, machine learning, and cybersecurity.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  href={`mailto:${PROFILE.email}`}
                  whileHover={{ y: -4, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <Mail className="w-4 h-4" />
                  Send Email
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>

                <motion.a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-100 bg-[#0d1730] border border-slate-700 hover:border-blue-400/70 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  LinkedIn
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>

                <motion.a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-100 bg-[#0d1730] border border-slate-700 hover:border-cyan-400/70 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Github className="w-4 h-4 text-cyan-300" />
                  GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>

            {/* Right contact details */}
            <div className="contact-details lg:col-span-5 lg:border-l lg:border-slate-800/80 lg:pl-10 space-y-7">
              <motion.div
                className="contact-detail flex items-start gap-4"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.25 }}
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/15 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-cyan-300" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-400 mb-2">
                    Email address
                  </p>

                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-slate-100 hover:text-cyan-300 transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>

                    <motion.button
                      type="button"
                      onClick={handleCopyEmail}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-cyan-300" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="contact-detail flex items-start gap-4"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.25 }}
              >
                <div className="w-10 h-10 rounded-xl bg-violet-400/10 border border-violet-400/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-violet-300" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400 mb-2">
                    Institution
                  </p>
                  <p className="text-sm font-medium text-slate-200 leading-relaxed">
                    {PROFILE.college}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
