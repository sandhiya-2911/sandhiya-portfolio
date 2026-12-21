import { useEffect } from 'react';
import { Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectIllustration } from './ProjectIllustrations';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#02050d]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0a1226] border border-slate-700/80 shadow-[0_24px_80px_-20px_rgba(34,211,238,0.28)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#050914]/85 border border-slate-700 text-slate-200 hover:text-white hover:border-cyan-400/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <X className="w-4 h-4" />
        </button>

        <ProjectIllustration projectId={project.id} />

        <div className="p-6 sm:p-8">
          <div className="text-xs text-cyan-300 font-medium mb-2">
            <span>Project {project.index}</span>
            <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
            <span>{project.category}</span>
          </div>

          <h3
            id="project-modal-title"
            className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-4"
          >
            {project.title}
          </h3>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
            {project.summary}
          </p>

          <div className="mb-6">
            <h4 className="text-xs font-semibold tracking-wide text-slate-400 mb-3">
              Key features and implementation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-xs text-slate-400">
              <span className="text-slate-300 font-medium">Technologies: </span>
              <span>{project.technologies.join(' · ')}</span>
            </div>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium text-slate-300 bg-slate-900/90 border border-dashed border-slate-700 whitespace-nowrap shrink-0">
                <Github className="w-3.5 h-3.5 text-slate-400" />
                GitHub link placeholder (coming soon)
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
