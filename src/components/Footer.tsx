import { useEffect, useRef } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  Sparkles,
} from 'lucide-react';

import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  ALL_SECTION_LINKS,
  PROFILE,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Footer entrance animation
  useEffect(() => {
    const footer = footerRef.current;

    if (!footer || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-content',
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            once: true,
          },
        }
      );

      // Background glow
      gsap.to('.footer-glow', {
        opacity: 0.8,
        scale: 1.2,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, footer);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const socialLinks = [
    {
      label: 'Email Sandhiya B',
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      color: 'hover:border-violet-400/60 hover:text-violet-300',
    },
    {
      label: 'Sandhiya B on LinkedIn',
      href: PROFILE.linkedinUrl,
      icon: Linkedin,
      color: 'hover:border-blue-400/60 hover:text-blue-300',
    },
    {
      label: 'Sandhiya B on GitHub',
      href: PROFILE.githubUrl,
      icon: Github,
      color: 'hover:border-cyan-400/60 hover:text-cyan-300',
    },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-slate-800/70 bg-[#040812]"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="footer-glow pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-cyan-500/10 blur-[100px]"
      />

      {/* Decorative top line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
      />

      <div className="relative max-w-6xl mx-auto px-6 py-12">

        {/* Main Footer */}
        <div className="footer-content flex flex-col md:flex-row md:items-center md:justify-between gap-8">

          {/* Brand */}
          <div>
            <motion.a
              href="#home"
              whileHover={
                prefersReducedMotion ? undefined : { x: 4 }
              }
              className="inline-flex items-center gap-2 font-display text-base font-semibold text-white hover:text-cyan-300 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {PROFILE.name}
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </motion.a>

            <p className="mt-2 text-xs text-slate-400">
              {PROFILE.degree} · {PROFILE.period}
            </p>
          </div>

          {/* Footer Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            {ALL_SECTION_LINKS.map((link, index) => (
              <motion.a
                key={link.id}
                href={link.href}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 8 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.3,
                  delay: prefersReducedMotion ? 0 : index * 0.05,
                }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -3 }
                }
                className="text-xs text-slate-400 hover:text-cyan-300 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={
                    social.href.startsWith('mailto:')
                      ? undefined
                      : '_blank'
                  }
                  rel={
                    social.href.startsWith('mailto:')
                      ? undefined
                      : 'noopener noreferrer'
                  }
                  aria-label={social.label}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -5,
                          scale: 1.1,
                        }
                  }
                  whileTap={
                    prefersReducedMotion
                      ? undefined
                      : { scale: 0.92 }
                  }
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 text-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${social.color}`}
                >
                  <Icon
                    className="w-4 h-4"
                    aria-hidden="true"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Copyright Section */}
        <div className="footer-content mt-10 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-500">

          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>

          <p className="text-slate-500">
            {PROFILE.college}
          </p>

          {/* Back to Top */}
          <motion.a
            href="#home"
            whileHover={
              prefersReducedMotion
                ? undefined
                : {
                    y: -5,
                    scale: 1.05,
                  }
            }
            whileTap={
              prefersReducedMotion
                ? undefined
                : { scale: 0.9 }
            }
            aria-label="Back to top"
            className="group inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
          </motion.a>
        </div>

        {/* Bottom decorative line */}
        <div className="mt-8 flex items-center justify-center gap-2">
          <span className="w-8 h-px bg-gradient-to-r from-transparent to-cyan-500/50" />
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70" />
          <span className="w-8 h-px bg-gradient-to-l from-transparent to-cyan-500/50" />
        </div>
      </div>
    </footer>
  );
}