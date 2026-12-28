import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import gsap from 'gsap';

import {
  ALL_SECTION_LINKS,
  DESKTOP_NAV_LINKS,
  PROFILE,
} from '../data/portfolioData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const prefersReducedMotion = useReducedMotion();

  // Navbar entrance animation
  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.navbar-inner',
        { y: -25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'all',
        }
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Navbar background on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section detection
  useEffect(() => {
    const elements = ALL_SECTION_LINKS
      .map((link) => document.getElementById(link.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Close mobile menu with Escape
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <motion.header
      animate={{
        backgroundColor:
          scrolled || mobileOpen
            ? 'rgba(5, 9, 20, 0.94)'
            : 'rgba(5, 9, 20, 0)',
        borderColor:
          scrolled || mobileOpen
            ? 'rgba(51, 65, 85, 0.7)'
            : 'rgba(51, 65, 85, 0)',
      }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 inset-x-0 z-50 border-b backdrop-blur-xl"
    >
      <div className="navbar-inner max-w-6xl mx-auto px-6 h-16 md:h-[72px] flex items-center justify-between gap-8">

        {/* Logo */}
        <motion.a
          href="#home"
          onClick={closeMobileMenu}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="font-display text-lg font-semibold tracking-tight text-white hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <span>{PROFILE.brandMark}</span>
          <span className="text-cyan-400">.</span>
        </motion.a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {DESKTOP_NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;

            return (
              <motion.a
                key={link.id}
                href={link.href}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}

                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-1 h-[2px] w-full rounded-full bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 origin-left"
                  initial={false}
                  animate={{
                    scaleX: isActive ? 1 : 0,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.3,
                    ease: 'easeInOut',
                  }}
                />
              </motion.a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 shrink-0">

          {/* Contact Button */}
          <motion.a
            href="#contact"
            whileHover={
              prefersReducedMotion
                ? undefined
                : { scale: 1.05, y: -2 }
            }
            whileTap={
              prefersReducedMotion
                ? undefined
                : { scale: 0.96 }
            }
            className="hidden md:inline-flex items-center gap-2 justify-center px-4 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 hover:brightness-110 transition-all shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            Contact
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-700/80 text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: 'auto',
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.3,
              ease: 'easeInOut',
            }}
            className="md:hidden overflow-hidden bg-[#060b18]/98 border-t border-slate-800/80"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {ALL_SECTION_LINKS.map((link, index) => {
                const isActive = activeId === link.id;

                return (
                  <motion.li
                    key={link.id}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, x: -15 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      delay: prefersReducedMotion ? 0 : index * 0.045,
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={closeMobileMenu}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between min-h-11 px-3 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-cyan-300 bg-cyan-500/10'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                      }`}
                    >
                      {link.label}

                      {isActive && (
                        <motion.span
                          layoutId="mobile-active-indicator"
                          className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                        />
                      )}
                    </a>
                  </motion.li>
                );
              })}

              {/* Mobile Contact Link */}
              <motion.li
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : 0.2,
                }}
                className="pt-3 mt-2 border-t border-slate-800/80"
              >
                <a
                  href="#contact"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-center gap-2 w-full min-h-11 px-4 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  Let's Connect
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}