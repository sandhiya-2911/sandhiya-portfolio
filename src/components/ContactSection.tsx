import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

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
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-panel',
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
      className="relative py-20 md:py-24 scroll-mt-20 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Contact Heading */}
        <motion.h2
          id="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-3xl md:text-4xl font-bold text-cyan-400 mb-12"
        >
          Contact
        </motion.h2>

        {/* Contact Card */}
        <div className="contact-panel relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-900/60 via-cyan-900/40 to-purple-900/50 backdrop-blur-xl p-8 md:p-10 shadow-2xl">

          {/* Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/4 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-10 w-72 h-72 rounded-full bg-purple-500/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-12">

            {/* Email */}
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <Mail className="w-6 h-6 text-white shrink-0" />

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-base sm:text-lg md:text-xl text-white hover:text-cyan-300 transition-colors break-all"
                >
                  {PROFILE.email}
                </a>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Copy email address"
                  className="text-slate-300 hover:text-cyan-300 transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </motion.button>
              </div>

              {copied && (
                <span className="text-xs text-cyan-300">
                  Email copied!
                </span>
              )}
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-10">

              <motion.a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                whileHover={{ y: -5, scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                className="text-white hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="w-10 h-10" />
              </motion.a>

              <motion.a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                whileHover={{ y: -5, scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                className="text-white hover:text-cyan-300 transition-colors"
              >
                <Github className="w-10 h-10" />
              </motion.a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}