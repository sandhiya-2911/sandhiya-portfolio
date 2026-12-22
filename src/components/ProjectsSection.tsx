
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ProjectIllustration } from './ProjectIllustrations';
import { SectionHeading } from './SectionHeading';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 md:py-28 scroll-mt-20"
    >
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div id="projects-heading">
          <SectionHeading
            index="03"
            title="Projects"
            subtitle="Practical projects built across machine learning, cybersecurity awareness, and front-end web development."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="surface-card rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Open full details for ${project.title}`}
                className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
              >
                <ProjectIllustration projectId={project.id} />
              </button>

              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <div className="text-xs font-medium text-cyan-300 mb-2">
                  <span>{project.index}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                  <span>{project.category}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight mb-4">
                  {project.title}
                </h3>

                <ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-6">
                  {project.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 border-t border-slate-800/80 space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <span className="text-slate-200 font-medium">Built with: </span>
                    <span>{project.technologies.join(' · ')}</span>
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-1 py-0.5"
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
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-100 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-colors whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub Repo
                        </a>
                      )}

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-white bg-cyan-600 hover:bg-cyan-500 transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
