import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Github, X } from 'lucide-react';

import type { ProjectItem } from '../data/portfolioData';
import { ProjectIllustration } from './ProjectIllustrations';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }

      if (event.key === 'Tab') {
        const modal = document.querySelector('[data-project-modal]');
        const focusableElements = modal?.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );

        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [project, onClose]);

  const duration = prefersReducedMotion ? 0 : 0.3;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#02050d]/85 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration }}
          onClick={onClose}
        >
          <motion.div
            data-project-modal
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0a1226] border border-slate-700/80 shadow-[0_24px_80px_-20px_rgba(34,211,238,0.28)]"
            initial={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : 35,
              scale: prefersReducedMotion ? 1 : 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : 20,
              scale: prefersReducedMotion ? 1 : 0.97,
            }}
            transition={{
              duration,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close button */}
            <motion.button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              whileHover={prefersReducedMotion ? undefined : { rotate: 90, scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#050914]/85 border border-slate-700 text-slate-200 hover:text-white hover:border-cyan-400/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="w-4 h-4" />
            </motion.button>

            {/* Project illustration */}
            <ProjectIllustration projectId={project.id} />

            <div className="p-6 sm:p-8">
              {/* Project category */}
              <div className="text-xs text-cyan-300 font-medium mb-2">
                <span>Project {project.index}</span>
                <span aria-hidden="true" className="mx-2 text-slate-600">
                  ·
                </span>
                <span>{project.category}</span>
              </div>

              {/* Project title */}
              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-4"
              >
                {project.title}
              </h3>

              {/* Project description */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                {project.summary}
              </p>

              {/* Project highlights */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold tracking-wide text-slate-400 mb-3">
                  Key features and implementation
                </h4>

                <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
                  {project.highlights.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, x: 12 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: prefersReducedMotion ? 0 : 0.15 + index * 0.07,
                      }}
                      className="flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Technologies and GitHub */}
              <div className="pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-xs text-slate-400">
                  <span className="text-slate-300 font-medium">
                    Technologies:{' '}
                  </span>
                  <span>{project.technologies.join(' · ')}</span>
                </div>

                {project.githubUrl ? (
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </motion.a>
                ) : (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium text-slate-300 bg-slate-900/90 border border-dashed border-slate-700 whitespace-nowrap shrink-0">
                    <Github className="w-3.5 h-3.5 text-slate-400" />
                    GitHub link placeholder (coming soon)
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}