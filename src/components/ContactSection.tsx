import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

export function ContactSection() {
  const { ref, isVisible } = useReveal();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 md:py-28 scroll-mt-20"
    >
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div id="contact-heading">
          <SectionHeading
            index="07"
            title="Contact"
            subtitle="I am open to connecting for learning opportunities, collaborations, and internships."
          />
        </div>

        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0b1530] via-[#0a1328] to-[#121536] border border-slate-700/70 p-8 sm:p-10 md:p-12 shadow-[0_24px_64px_-24px_rgba(34,211,238,0.22)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-violet-600/15 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-4">
                Let&apos;s connect and build something meaningful.
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mb-7">
                Feel free to reach out by email, explore my work on GitHub, or connect with me directly on LinkedIn. I am always glad to discuss web development, machine learning, and cybersecurity.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 hover:brightness-110 transition-all shadow-[0_10px_28px_-10px_rgba(34,211,238,0.5)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <Mail className="w-4 h-4" />
                  Send Email
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg text-sm font-semibold text-slate-100 bg-[#0d1730] border border-slate-700 hover:border-blue-400/70 hover:text-white transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  LinkedIn
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg text-sm font-semibold text-slate-100 bg-[#0d1730] border border-slate-700 hover:border-cyan-400/70 hover:text-white transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Github className="w-4 h-4 text-cyan-300" />
                  GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-slate-800/80 lg:pl-10 space-y-6">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-cyan-300 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-400 mb-1">
                    Email
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-slate-100 hover:text-cyan-300 transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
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
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-violet-300 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-400 mb-1">
                    Location
                  </p>
                  <p className="text-sm font-medium text-slate-200">
                    {PROFILE.college}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
