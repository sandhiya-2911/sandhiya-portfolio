import { Github, Linkedin, Mail } from 'lucide-react';
import { ALL_SECTION_LINKS, PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-[#040812]">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <a
              href="#home"
              className="font-display text-base font-semibold text-white hover:text-cyan-300 transition-colors"
            >
              {PROFILE.name}
            </a>
            <p className="mt-1 text-xs text-slate-400">
              {PROFILE.degree} · {PROFILE.period}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {ALL_SECTION_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-xs text-slate-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Sandhiya B"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:border-violet-400/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sandhiya B on LinkedIn"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:border-blue-400/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sandhiya B on GitHub"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:border-cyan-400/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.college}</p>
        </div>
      </div>
    </footer>
  );
}
