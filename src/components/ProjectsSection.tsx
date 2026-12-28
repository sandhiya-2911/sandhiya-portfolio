
import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectIllustration } from './ProjectIllustrations';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 65 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 w-80 h-80 rounded-full bg-violet-500/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          id="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <SectionHeading
            index="03"
            title="Projects"
            subtitle="Practical projects built across machine learning, cybersecurity awareness, and front-end web development."
          />
        </motion.div>

        <div className="projects-grid grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileHover={{ y: -9 }}
              transition={{
                duration: 0.35,
                ease: 'easeOut',
              }}
              className="project-card group relative surface-card rounded-2xl overflow-hidden flex flex-col border border-slate-800/70 hover:border-cyan-400/40 transition-colors duration-500"
            >
              {/* Top accent line */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 opacity-50 group-hover:opacity-100 transition-opacity duration-500 z-10"
              />

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Open full details for ${project.title}`}
                className="relative block w-full text-left cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
              >
                <motion.div
                  className="origin-center"
                  whileHover={{ scale: 1.045 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                  <ProjectIllustration projectId={project.id} />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#070c1b]/30 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>

              <div className="relative p-6 sm:p-8 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-300 mb-3">
                  <span>{project.index}</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span>{project.category}</span>
                  <Sparkles className="w-3.5 h-3.5 ml-auto text-violet-300/80" />
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight mb-4 group-hover:text-cyan-100 transition-colors duration-300">
                  {project.title}
                </h3>

                <ul className="space-y-3 text-sm text-slate-300 leading-relaxed mb-7">
                  {project.highlights.map((bullet, bulletIndex) => (
                    <motion.li
                      key={bullet}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: 0.15 + bulletIndex * 0.08,
                      }}
                      className="flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.35)]"
                      />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 border-t border-slate-800/80 space-y-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500 font-semibold mb-2">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium text-cyan-200/90 bg-cyan-400/[0.07] border border-cyan-400/15"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-1 py-1"
                    >
                      View details
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-100 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 hover:border-slate-500 transition-all duration-300 whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      )}

                      {project.id === 'daily-task-planner' && (
                        <a
                          href="https://sandhiya-2911.github.io/daily-task-planner/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-lg shadow-cyan-500/10 transition-all duration-300 whitespace-nowrap"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
